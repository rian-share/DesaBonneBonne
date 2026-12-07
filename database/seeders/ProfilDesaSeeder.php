<?php

namespace Database\Seeders;

use App\Models\Profil_Desa;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

// Data dummy profil desa: sambutan kepala desa, visi-misi, bagan organisasi, dan wilayah desa.
// Jalankan: php artisan db:seed --class=ProfilDesaSeeder
// Hanya mengisi data yang BELUM ada, jadi data yang sudah diisi lewat CMS tidak tertimpa.
// Nama desa tetangga & luas wilayah hanya contoh, silakan diganti lewat CMS.
class ProfilDesaSeeder extends Seeder
{
    public function run(): void
    {
        $namaKades = User::where('role', 'kades')->value('nama_operator') ?? 'Kepala Desa';

        $data = [
            'profil-kepdes' => [
                // foto null: beranda memakai ilustrasi bawaan sampai foto diunggah lewat CMS
                'foto_kepdes' => null,
                'nama_kepdes' => $namaKades,
                'kata_sambutan' => "Assalamu'alaikum warahmatullahi wabarakatuh.\n"
                    . "Selamat datang di website resmi Desa Bonne-bonne. Website ini kami hadirkan sebagai sarana informasi dan pelayanan publik yang terbuka bagi seluruh masyarakat.\n"
                    . "Melalui website ini, warga dapat mengetahui profil desa, transparansi anggaran, data kependudukan, potensi desa, hingga mengajukan layanan surat dan pengaduan secara daring.\n"
                    . "Kami berharap website ini dapat mempererat hubungan antara pemerintah desa dan masyarakat, serta mendorong kemajuan Desa Bonne-bonne bersama-sama.\n"
                    . "Wassalamu'alaikum warahmatullahi wabarakatuh.",
            ],
            'visi-misi' => [
                'visi' => 'Terwujudnya Desa Bonne-bonne yang maju, mandiri, sejahtera, dan berbudaya melalui tata kelola pemerintahan yang transparan dan pelayanan yang prima.',
                'misi' => [
                    ['misi' => 'Meningkatkan kualitas pelayanan publik yang cepat, mudah, dan berbasis teknologi informasi.'],
                    ['misi' => 'Mewujudkan tata kelola pemerintahan desa yang transparan, akuntabel, dan partisipatif.'],
                    ['misi' => 'Membangun infrastruktur desa yang merata untuk mendukung kegiatan ekonomi warga.'],
                    ['misi' => 'Mengembangkan potensi pertanian, perkebunan, perikanan, dan UMKM sebagai penggerak ekonomi desa.'],
                    ['misi' => 'Meningkatkan kualitas kesehatan, pendidikan, dan pelestarian budaya Mandar.'],
                ],
            ],
            'wilayah-desa' => [
                'luas_wilayah' => 1250,
                'utara' => 'Desa Tandung',
                'timur' => 'Desa Napo',
                'selatan' => 'Desa Limboro',
                'barat' => 'Desa Samasundu',
            ],
        ];
        foreach ($data as $key => $value) {
            Profil_Desa::firstOrCreate(['key' => $key], ['data_value' => $value]);
        }

        // bagan: berkas gambar hanya disalin bila bagan belum pernah diunggah
        foreach (['bagan-pemerintahan-desa', 'bagan-bpd'] as $key) {
            if (Profil_Desa::where('key', $key)->exists()) continue;
            $path = "dashboard/dummy-{$key}.jpg";
            Storage::disk('public')->put($path, file_get_contents(database_path("seeders/images/profil/{$key}.jpg")));
            Profil_Desa::create(['key' => $key, 'data_value' => ['img' => $path]]);
        }
    }
}
