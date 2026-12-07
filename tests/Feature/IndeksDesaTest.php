<?php

namespace Tests\Feature;

use App\Models\IndeksDesa;
use App\Models\IndeksStatus;
use App\Models\User;
use Database\Seeders\IndeksDesaDummySeeder;
use Database\Seeders\IndeksDesaSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndeksDesaTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(IndeksDesaSeeder::class);
        // UserFactory proyek belum cocok dengan tabel users, jadi cukup user yang tidak disimpan
        $this->actingAs((new User())->forceFill(['is_active' => true]));
    }

    // total skor 400 dari 635 → 62,99 → Berkembang
    private function payload(): array
    {
        $skor = array_fill_keys(range(1, 13), 0);
        $skor = array_replace($skor, [1 => 45, 2 => 100, 3 => 15, 6 => 40, 7 => 120, 12 => 35, 13 => 45]);
        return ['tahun' => 2025, 'skor' => $skor];
    }

    public function test_status_mengikuti_batas_rentang_pasal_26(): void
    {
        $this->assertSame('Sangat Tertinggal', IndeksStatus::untukNilai(0)->nama);
        $this->assertSame('Sangat Tertinggal', IndeksStatus::untukNilai(49.48)->nama);
        $this->assertSame('Tertinggal', IndeksStatus::untukNilai(49.49)->nama);
        $this->assertSame('Tertinggal', IndeksStatus::untukNilai(57.38)->nama);
        $this->assertSame('Berkembang', IndeksStatus::untukNilai(57.39)->nama);
        $this->assertSame('Berkembang', IndeksStatus::untukNilai(69.34)->nama);
        $this->assertSame('Maju', IndeksStatus::untukNilai(69.35)->nama);
        $this->assertSame('Maju', IndeksStatus::untukNilai(79.62)->nama);
        $this->assertSame('Mandiri', IndeksStatus::untukNilai(79.63)->nama);
        $this->assertSame('Mandiri', IndeksStatus::untukNilai(100)->nama);
    }

    public function test_nilai_dan_status_dihitung_otomatis_dari_skor(): void
    {
        $this->post(route('admin.indeks.desa.save'), $this->payload())
            ->assertSessionHasNoErrors()
            ->assertSessionHas('flash.status', true);

        $indeks = IndeksDesa::firstOrFail();
        $this->assertSame(62.99, $indeks->nilai_indeks);
        $this->assertSame('Berkembang', $indeks->status->nama);
        $this->assertSame(13, $indeks->subDimensi()->count());
        // skor maks disimpan dari master resmi, bukan dari form
        $this->assertSame(100, $indeks->subDimensi()->find(2)->pivot->skor_maks);
    }

    public function test_halaman_mengirim_data_untuk_grafik(): void
    {
        $this->post(route('admin.indeks.desa.save'), $this->payload());

        $this->get(route('admin.indeks.desa'))
            ->assertOk()
            ->assertInertia(fn($page) => $page
                ->component('admin/CMS/indeks_desa')
                ->loadDeferredProps(fn($reload) => $reload
                    ->has('dimensi', 6)
                    ->has('dimensi.0.sub_dimensi', 3)
                    ->has('status', 5)
                    ->has('indeksDesa', 1)
                    ->has('indeksDesa.0.skor', 13)
                    ->where('indeksDesa.0.nilai_indeks', 62.99)));
    }

    public function test_skor_melebihi_maks_atau_kosong_ditolak(): void
    {
        $payload = $this->payload();
        $payload['skor'][1] = 46;   // Pendidikan maks 45
        unset($payload['skor'][5]); // Fasilitas Masyarakat tidak diisi

        $this->post(route('admin.indeks.desa.save'), $payload)
            ->assertSessionHasErrors(['skor.1', 'skor.5']);

        $this->assertDatabaseCount('indeks_desa', 0);
    }

    public function test_seeder_contoh_memakai_rumus_dan_status_yang_sama_dengan_admin(): void
    {
        $this->seed(IndeksDesaDummySeeder::class);
        $this->seed(IndeksDesaDummySeeder::class); // aman dijalankan ulang

        $data = IndeksDesa::with('status')->orderBy('tahun')->get();
        $this->assertSame([2024, 2025, 2026], $data->pluck('tahun')->all());
        $this->assertSame([57.48, 65.35, 75.91], $data->pluck('nilai_indeks')->all());
        $this->assertSame(['Berkembang', 'Berkembang', 'Maju'], $data->pluck('status.nama')->all());
        $this->assertSame(482, (int) $data->last()->subDimensi()->sum('skor'));
        $this->assertSame(13, $data->last()->subDimensi()->count());
    }

    public function test_halaman_publik_mengirim_data_yang_sama_dengan_admin(): void
    {
        $this->seed(IndeksDesaDummySeeder::class);
        auth()->logout(); // halaman publik tanpa login

        $this->get(route('infografis.indeks.desa'))
            ->assertOk()
            ->assertInertia(fn($page) => $page
                ->component('infografis/IndeksDesa/indeksDesa', false)
                ->missing('indeksDesa') // dimuat susulan
                ->loadDeferredProps(fn($reload) => $reload
                    ->has('dimensi', 6)
                    ->has('status', 5)
                    ->has('indeksDesa', 3)
                    ->has('indeksDesa.2.skor', 13)
                    ->where('indeksDesa.2.nilai_indeks', 75.91)));
    }
}
