<?php

namespace Database\Seeders;

use App\Models\PotensiDesa;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

// Data dummy Potensi Desa: satu halaman per kategori (seperti "Potensi Perikanan").
// Jalankan: php artisan db:seed --class=PotensiDesaSeeder
// Aman dijalankan ulang (tanpa duplikat); potensi dummy yang sudah ada ikut diperbarui.
// Angka luas/jumlah di isi konten hanya contoh, bukan data resmi desa.
class PotensiDesaSeeder extends Seeder
{
    public function run(): void
    {
        $penulisId = User::where('role', 'kades')->value('id') ?? User::value('id');

        $daftarPotensi = [
            [
                'kategori' => 'Pertanian',
                'ringkasan' => 'Sawah irigasi dan ladang palawija menjadi sumber penghidupan utama sebagian besar warga.',
                'isi_konten' => "## A. Tanaman Pangan\nDesa Bonne-bonne memiliki lahan sawah irigasi seluas ±85 ha dengan dua kali musim tanam setiap tahun. Saluran irigasi dirawat bersama melalui kerja bakti warga menjelang musim tanam.\n## B. Palawija dan Hortikultura\nSelain padi, warga menanam jagung, kacang tanah, dan sayuran di lahan kering sebagai tanaman sela. Hasilnya dijual ke pasar kecamatan dan pengepul.",
                'is_aktif' => true,
                'hari_lalu' => 20,
            ],
            [
                'kategori' => 'Perkebunan',
                'ringkasan' => 'Kakao dan kelapa menjadi komoditas perkebunan unggulan dengan kebun rakyat yang luas.',
                'isi_konten' => "## A. Kakao\nKakao merupakan komoditas unggulan dengan kebun rakyat seluas ±120 ha. Kelompok tani mulai mengolah biji kakao fermentasi agar harga jual lebih tinggi.\n## B. Kelapa dan Kopra\nPohon kelapa tumbuh di sepanjang kebun warga. Buahnya diolah menjadi kopra dan minyak kelapa tradisional.",
                'is_aktif' => true,
                'hari_lalu' => 16,
            ],
            [
                'kategori' => 'Peternakan',
                'ringkasan' => 'Kelompok ternak warga mengembangkan sapi potong dan unggas sebagai tabungan keluarga.',
                'isi_konten' => "## A. Ternak Besar\nKelompok ternak memelihara sapi potong dengan pakan dari limbah pertanian seperti jerami padi. Ternak menjadi tabungan keluarga sekaligus pemasok hewan kurban.\n## B. Ternak Unggas\nAyam kampung dan itik dipelihara di pekarangan rumah untuk memenuhi kebutuhan telur dan daging warga.",
                'is_aktif' => true,
                'hari_lalu' => 12,
            ],
            [
                'kategori' => 'Perikanan',
                'ringkasan' => 'Tambak bandeng dan udang dikelola warga secara tradisional untuk pasar Polewali Mandar.',
                'isi_konten' => "## A. Perikanan Budidaya\nWarga mengelola tambak secara tradisional dengan komoditas utama bandeng dan udang windu. Panen dilakukan setiap 4–5 bulan untuk memenuhi pasar lokal Polewali Mandar.\n## B. Perikanan Tangkap\nSebagian warga juga menjadi nelayan tangkap dengan perahu kecil, menghasilkan ikan dan udang segar yang dijual langsung di pasar.",
                'is_aktif' => true,
                'hari_lalu' => 8,
            ],
            [
                'kategori' => 'UMKM',
                'ringkasan' => 'Tenun sarung sutera Mandar dan gula aren menjadi produk unggulan usaha warga.',
                'isi_konten' => "## A. Tenun Sarung Sutera Mandar\nPara penenun perempuan melestarikan sarung sutera khas Mandar dengan alat tenun tradisional. Produk dipasarkan langsung maupun secara daring.\n## B. Olahan Pangan\nGula aren cetak dan kue tradisional diproduksi rumahan, dan kemasannya sedang dikembangkan bersama BUMDes.",
                'is_aktif' => true,
                'hari_lalu' => 4,
            ],
            [
                // nonaktif: tidak boleh tampil di beranda / halaman publik, untuk memastikan filter status bekerja
                'kategori' => 'Wisata',
                'ringkasan' => 'Potensi wisata alam dan budaya yang sedang dipersiapkan pengembangannya.',
                'isi_konten' => "## A. Wisata Alam\nPemandangan persawahan dan perbukitan desa berpotensi dikembangkan menjadi agrowisata.\n## B. Wisata Budaya\nTradisi dan kesenian Mandar dapat dikemas menjadi atraksi budaya bagi pengunjung.",
                'is_aktif' => false,
                'hari_lalu' => 1,
            ],
        ];

        foreach ($daftarPotensi as $p) {
            $judul = "Potensi {$p['kategori']}";
            $slug = Str::slug($judul);
            // salinan per potensi seperti hasil unggahan admin; hapus potensi ikut menghapus berkas gambarnya
            $gambar = "potensi/dummy-{$slug}.jpg";
            Storage::disk('public')->put($gambar, file_get_contents(database_path("seeders/images/potensi/{$slug}.jpg")));

            $tanggal = now()->subDays($p['hari_lalu']);
            PotensiDesa::updateOrCreate(['kategori' => $p['kategori']], [
                'judul' => $judul,
                'slug' => $slug,
                'ringkasan' => $p['ringkasan'],
                'isi_konten' => $p['isi_konten'],
                'gambar' => $gambar,
                'is_aktif' => $p['is_aktif'],
                'penulis_id' => $penulisId,
                'created_at' => $tanggal,
            ]);
        }
    }
}
