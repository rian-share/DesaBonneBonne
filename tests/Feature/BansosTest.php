<?php

namespace Tests\Feature;

use App\Models\Bansos_Programs;
use App\Models\Penduduk;
use App\Models\PenerimaBansos;
use App\Models\User;
use Database\Seeders\BansosSeeder;
use Database\Seeders\KependudukanSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BansosTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(KependudukanSeeder::class); // ikut memanggil BansosSeeder
    }

    public function test_seeder_deterministik_aman_diulang_dan_tidak_melebihi_kuota(): void
    {
        $sebelum = PenerimaBansos::orderBy('id')->get(['bansos_program_id', 'penduduk_id', 'skor_kelayakan', 'status_penerima'])->toArray();
        $this->seed(BansosSeeder::class);

        $this->assertSame($sebelum, PenerimaBansos::orderBy('id')->get(['bansos_program_id', 'penduduk_id', 'skor_kelayakan', 'status_penerima'])->toArray());
        $this->assertSame(6, Bansos_Programs::count());
        foreach (Bansos_Programs::withCount(['penerima_bansos as terdaftar' => fn($q) => $q->where('status_penerima', 'Terdaftar')])->get() as $p) {
            $this->assertLessThanOrEqual($p->kuota, $p->terdaftar, $p->nama_program);
        }
        // sumber dana harus salah satu pilihan form admin
        $this->assertEmpty(Bansos_Programs::whereNotIn('sumber_dana', ['APBDes', 'APBN (Kemensos)', 'APBD Provinsi', 'APBD Kabupaten', 'Lainnya'])->pluck('nama_program'));
    }

    public function test_halaman_publik_hanya_menghitung_terdaftar_tanpa_identitas(): void
    {
        $terdaftar = PenerimaBansos::where('status_penerima', 'Terdaftar')->count();

        $this->get(route('infografis.bansos'))
            ->assertOk()
            ->assertInertia(fn($page) => $page
                ->component('infografis/Bansos/bansos', false)
                ->missing('bansos')
                ->loadDeferredProps(fn($reload) => $reload
                    ->where('bansos.total_penerima', $terdaftar)
                    ->has('bansos.program', 6)
                    ->has('bansos.program.0', fn($p) => $p->hasAll(['id', 'nama_program', 'sumber_dana', 'kuota', 'penerima']))
                    ->etc()));

        $rekap = Bansos_Programs::rekapPublik();
        $this->assertSame($terdaftar, $rekap['program']->sum('penerima'));
        $this->assertSame($rekap['kk_penerima'], collect($rekap['dusun'])->sum('kk_penerima'));
        $json = json_encode($rekap);
        $this->assertStringNotContainsString(Penduduk::first()->nik, $json);
    }

    public function test_cek_nik_penerima_terdaftar_menampilkan_nama_tersamar(): void
    {
        $orang = PenerimaBansos::where('status_penerima', 'Terdaftar')->first()->penduduk;

        $this->from(route('infografis.bansos'))
            ->post(route('infografis.bansos.cek'), ['nik' => $orang->nik])
            ->assertRedirect(route('infografis.bansos'))
            ->assertSessionHas('flash.status', true)
            ->assertSessionHas('flash.data_bansos.nama', fn($nama) => $nama !== $orang->nama_lengkap && str_starts_with($nama, mb_substr($orang->nama_lengkap, 0, 2) . '***'))
            ->assertSessionHas('flash.data_bansos.program', fn($p) => count($p) >= 1 && !isset($p[0]['penduduk_id']));

        // muat ulang sebagian setelah cek (only: flash, errors): data grafik tidak ikut dikirim ulang
        $props = $this->withHeaders([
            'X-Inertia' => 'true',
            'X-Inertia-Version' => \Inertia\Inertia::getVersion(),
            'X-Inertia-Partial-Component' => 'infografis/Bansos/bansos',
            'X-Inertia-Partial-Data' => 'flash,errors',
        ])->get(route('infografis.bansos'))->assertOk()->json('props');
        $this->assertArrayNotHasKey('bansos', $props);
        $this->assertArrayHasKey('flash', $props);
    }

    public function test_cek_nik_bukan_penerima_atau_belum_ditetapkan_atau_tidak_valid(): void
    {
        // warga yang hanya berstatus Usulan (belum ditetapkan di program mana pun)
        $terdaftar = PenerimaBansos::where('status_penerima', 'Terdaftar')->pluck('penduduk_id');
        $usulan = PenerimaBansos::where('status_penerima', 'Usulan')->whereNotIn('penduduk_id', $terdaftar)->firstOrFail()->penduduk;

        foreach ([$usulan->nik, '7604059999999999'] as $nik) {
            $this->post(route('infografis.bansos.cek'), ['nik' => $nik])
                ->assertSessionHas('flash.status', false)
                ->assertSessionMissing('flash.data_bansos');
        }
        $this->post(route('infografis.bansos.cek'), ['nik' => '12345'])->assertSessionHasErrors('nik');
    }

    public function test_program_tahun_depan_belum_tampil_sebelum_tahunnya_tiba(): void
    {
        $tahunIni = now()->year;
        $depan = Bansos_Programs::create(['nama_program' => 'BLT Dana Desa ' . ($tahunIni + 1), 'sumber_dana' => 'APBDes', 'tahun' => $tahunIni + 1, 'kuota' => 5]);
        PenerimaBansos::create(['bansos_program_id' => $depan->id, 'penduduk_id' => Penduduk::value('id'), 'status_penerima' => 'Terdaftar']);

        // tahun ini: tetap program tahun ini, program tahun depan belum ikut
        $rekap = Bansos_Programs::rekapPublik();
        $this->assertSame($tahunIni, $rekap['tahun']);
        $this->assertNotContains($depan->id, $rekap['program']->pluck('id'));

        // tahun depan tiba: program tahun depan tampil
        $this->travelTo(now()->addYear()->startOfYear());
        $this->assertSame($tahunIni + 1, Bansos_Programs::rekapPublik()['tahun']);

        // tahun berikutnya tanpa program baru: tetap menampilkan tahun terakhir, tidak kosong
        $this->travelTo(now()->addYear());
        $this->assertSame($tahunIni + 1, Bansos_Programs::rekapPublik()['tahun']);
    }

    public function test_jika_hanya_ada_program_tahun_depan_tetap_ditampilkan(): void
    {
        Bansos_Programs::query()->update(['tahun' => now()->year + 1]);
        $this->assertSame(now()->year + 1, Bansos_Programs::rekapPublik()['tahun']);
    }

    public function test_ringkasan_admin_sama_dengan_publik_dan_tidak_ikut_filter_tabel(): void
    {
        $this->actingAs((new User())->forceFill(['is_active' => true]));
        $rekap = Bansos_Programs::rekapPublik();
        $menunggu = PenerimaBansos::whereIn('status_penerima', ['Usulan', 'Layak'])->count();

        // tanpa filter & dengan filter program: angka ringkasan harus tetap sama
        foreach ([[], ['penerima_bansos_filter' => Bansos_Programs::value('id')]] as $query) {
            $this->get(route('admin.layanan.kependudukan', $query))
                ->assertOk()
                ->assertInertia(fn($page) => $page
                    ->missing('ringkasanBansos')
                    ->loadDeferredProps(fn($reload) => $reload
                        ->where('ringkasanBansos.kk_penerima', $rekap['kk_penerima'])
                        ->where('ringkasanBansos.total_penerima', $rekap['total_penerima'])
                        ->where('ringkasanBansos.program', 6)
                        ->where('ringkasanBansos.menunggu', $menunggu)
                        ->etc()));
        }
    }
}
