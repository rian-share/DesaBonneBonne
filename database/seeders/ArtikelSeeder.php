<?php

namespace Database\Seeders;

use App\Models\Artikel;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

// Data dummy untuk mencoba tampilan berita. Jalankan: php artisan db:seed --class=ArtikelSeeder
class ArtikelSeeder extends Seeder
{
    public function run(): void
    {
        $penulisId = User::where('role', 'kades')->value('id') ?? User::value('id');
        if (!$penulisId) {
            $this->command->warn('Belum ada akun user. Buat akun aparatur dulu sebelum menjalankan ArtikelSeeder.');
            return;
        }

        $daftarArtikel = [
            [
                'judul' => 'Pembangunan Jalan Desa Tahap 2 Resmi Dimulai',
                'kategori' => 'Pembangunan',
                'status' => 'Terbit',
                'hari_lalu' => 1,
                'dilihat' => 250,
                'isi' => "Pemerintah Desa Bonne-bonne resmi memulai pembangunan jalan desa tahap 2 sepanjang 1,2 km yang menghubungkan dusun dengan pusat desa.\nPembangunan ini dibiayai Dana Desa tahun anggaran berjalan dan ditargetkan rampung dalam tiga bulan. Warga diimbau berhati-hati saat melintas di area pekerjaan.",
            ],
            [
                'judul' => 'Posyandu Balita Rutin Digelar Setiap Bulan',
                'kategori' => 'Kesehatan',
                'status' => 'Terbit',
                'hari_lalu' => 4,
                'dilihat' => 132,
                'isi' => "Kegiatan posyandu balita kembali digelar dengan pemeriksaan berat badan, tinggi badan, serta pemberian makanan tambahan.\nOrang tua diharapkan rutin membawa balita ke posyandu sebagai upaya pencegahan stunting di Desa Bonne-bonne.",
            ],
            [
                'judul' => 'Penyaluran BLT Dana Desa Tahap III Berjalan Lancar',
                'kategori' => 'Bansos',
                'status' => 'Terbit',
                'hari_lalu' => 8,
                'dilihat' => 318,
                'isi' => "Penyaluran Bantuan Langsung Tunai (BLT) Dana Desa tahap III telah dilaksanakan di kantor desa.\nPenerima manfaat diminta membawa KTP dan Kartu Keluarga asli saat pengambilan bantuan.",
            ],
            [
                'judul' => 'Musyawarah Desa Bahas Rencana Kerja Pemerintah Desa 2027',
                'kategori' => 'Pemerintahan',
                'status' => 'Terbit',
                'hari_lalu' => 12,
                'dilihat' => 97,
                'isi' => "Pemerintah desa bersama BPD dan perwakilan warga menggelar musyawarah desa untuk menyusun Rencana Kerja Pemerintah Desa (RKPDes) tahun 2027.\nUsulan prioritas meliputi perbaikan irigasi, penerangan jalan, dan pemberdayaan UMKM.",
            ],
            [
                'judul' => 'Kerja Bakti Bersihkan Saluran Irigasi Persawahan',
                'kategori' => 'Kegiatan',
                'status' => 'Terbit',
                'hari_lalu' => 15,
                'dilihat' => 64,
                'isi' => "Warga Desa Bonne-bonne bergotong royong membersihkan saluran irigasi menjelang musim tanam.\nKegiatan ini diharapkan memperlancar aliran air ke lahan persawahan warga.",
            ],
            [
                // draf: tidak boleh tampil di beranda, untuk memastikan filter status bekerja
                'judul' => 'Rencana Festival Budaya Mandar di Desa Bonne-bonne',
                'kategori' => 'Budaya',
                'status' => 'Draf',
                'hari_lalu' => 0,
                'dilihat' => 0,
                'isi' => "Pemerintah desa berencana menggelar festival budaya Mandar untuk memperkenalkan kesenian dan kuliner khas desa.",
            ],
        ];

        foreach ($daftarArtikel as $a) {
            $slug = Str::slug($a['judul']);

            // gambar sumber ada di database/seeders/images/artikel/{slug}.jpg, disalin ke storage publik
            // seperti hasil unggahan CMS, lalu path-nya disimpan di kolom gambar_utama
            $gambar = "artikel/dummy-{$slug}.jpg";
            Storage::disk('public')->put($gambar, file_get_contents(database_path("seeders/images/artikel/{$slug}.jpg")));

            $tanggal = now()->subDays($a['hari_lalu']);
            // updateOrCreate: aman dijalankan ulang, artikel dummy lama ikut diperbarui
            Artikel::updateOrCreate(['slug' => $slug], [
                'judul' => $a['judul'],
                'kategori' => $a['kategori'],
                'isi_konten' => $a['isi'],
                'gambar_utama' => $gambar,
                'status' => $a['status'],
                'jumlah_dilihat' => $a['dilihat'],
                'penulis_id' => $penulisId,
                'tanggal_terbit' => $a['status'] === 'Terbit' ? $tanggal : null,
                'created_at' => $tanggal,
                'updated_at' => $tanggal,
            ]);
        }
    }
}
