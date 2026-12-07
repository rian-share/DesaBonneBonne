<?php

namespace Tests\Feature;

use App\Models\SdgsDesa;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SdgsDesaTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        // UserFactory proyek belum cocok dengan tabel users, jadi cukup user yang tidak disimpan
        $this->actingAs((new User())->forceFill(['is_active' => true]));
    }

    private function payload(array $ubah = []): array
    {
        $skor = array_combine(range(1, 18), array_map(fn($i) => 40 + $i / 2, range(1, 18)));
        return array_replace_recursive(['tahun' => 2025, 'skor_total' => 44.63, 'skor' => $skor], $ubah);
    }

    public function test_simpan_18_skor_dan_skor_total_manual(): void
    {
        $this->post(route('admin.sdgs.desa.save'), $this->payload(['skor' => [99 => 10]]))
            ->assertSessionHasNoErrors()
            ->assertSessionHas('flash.status', true);

        $sdgs = SdgsDesa::firstOrFail();
        // skor total tidak dihitung ulang: sama persis dengan yang diisi admin
        $this->assertSame(44.63, $sdgs->skor_total);
        // hanya 18 tujuan resmi; kunci asing dari form (99) dibuang
        $this->assertSame(range(1, 18), array_map('intval', array_keys($sdgs->skor)));
        $this->assertEqualsWithDelta(49.0, $sdgs->skor[18], 0.001);
    }

    public function test_validasi_skor(): void
    {
        $this->post(route('admin.sdgs.desa.save'), $this->payload(['skor' => [3 => 100.01], 'skor_total' => -1]))
            ->assertSessionHasErrors(['skor.3' => 'Skor maksimal 100.', 'skor_total' => 'Skor tidak boleh negatif.']);

        $tanpaTujuan5 = $this->payload();
        unset($tanpaTujuan5['skor'][5]);
        $this->post(route('admin.sdgs.desa.save'), $tanpaTujuan5)->assertSessionHasErrors(['skor.5' => 'Skor wajib diisi.']);

        $this->post(route('admin.sdgs.desa.save'), $this->payload(['skor' => [1 => 12.345]]))
            ->assertSessionHasErrors(['skor.1' => 'Skor maksimal 2 angka di belakang koma.']);

        $this->assertSame(0, SdgsDesa::count());
    }

    public function test_tahun_tidak_boleh_ganda_kecuali_saat_edit(): void
    {
        $this->post(route('admin.sdgs.desa.save'), $this->payload())->assertSessionHasNoErrors();
        $this->post(route('admin.sdgs.desa.save'), $this->payload())->assertSessionHasErrors(['tahun' => 'Data SDGs Desa untuk tahun ini sudah ada.']);

        $sdgs = SdgsDesa::firstOrFail();
        $this->post(route('admin.sdgs.desa.save', $sdgs), $this->payload(['skor_total' => 50]))->assertSessionHasNoErrors();
        $this->assertSame(50.0, $sdgs->fresh()->skor_total);
        $this->assertSame(1, SdgsDesa::count());
    }

    public function test_halaman_publik_mengirim_rekap_urut_tahun(): void
    {
        $this->post(route('admin.sdgs.desa.save'), $this->payload(['tahun' => 2026]));
        $this->post(route('admin.sdgs.desa.save'), $this->payload(['tahun' => 2024, 'tanggal_pemutakhiran' => '2024-11-30']));

        $rekap = SdgsDesa::rekapPublik();
        $this->assertSame([2024, 2026], $rekap->pluck('tahun')->all());
        $this->assertSame('2024-11-30', $rekap[0]['tanggal_pemutakhiran']);
        $this->assertCount(18, $rekap[0]['tujuan']);
        $this->assertSame(['no' => 18, 'nama' => 'Kelembagaan Desa Dinamis dan Budaya Desa Adaptif', 'skor' => 49.0], $rekap[0]['tujuan'][17]);

        // data dimuat susulan (deferred), bukan di respons awal
        $this->get(route('infografis.sdgs'))->assertOk()->assertInertia(fn($p) => $p
            ->component('infografis/Sdgs/sdgs', false)
            ->missing('sdgs'));
    }

    public function test_hapus(): void
    {
        $this->post(route('admin.sdgs.desa.save'), $this->payload());
        $this->delete(route('admin.sdgs.desa.delete', SdgsDesa::firstOrFail()))->assertSessionHas('flash.status', true);
        $this->assertSame(0, SdgsDesa::count());
    }

    public function test_tamu_tidak_bisa_mengubah_data(): void
    {
        auth()->logout();
        $this->post(route('admin.sdgs.desa.save'), $this->payload())->assertRedirect();
        $this->assertSame(0, SdgsDesa::count());
    }
}
