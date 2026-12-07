<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\JenisSurat;

class JenisSuratSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Kode surat mengikuti format yang dipakai Desa Bonne-Bonne (sesuai contoh surat dari desa).
        $daftarSurat = [
            [
                'kode_surat'       => '440',
                'nama_surat'       => 'Surat Keterangan Tidak Mampu',
                'template_file'    => 'surat.sktm',
                'persyaratan_json' => [
                    'Foto KTP',
                    'Foto Kartu Keluarga',
                    'Surat Pernyataan Tidak Mampu (Bermaterai & Diketahui Kepala Dusun)',
                ],
                'form_schema_json' => [],
                'is_active'        => true,
            ],
            [
                'kode_surat'       => '303',
                'nama_surat'       => 'Surat Keterangan Kelakuan Baik',
                'template_file'    => 'surat.skkb',
                'persyaratan_json' => ['Foto KTP', 'Foto Kartu Keluarga', 'Pengantar RT/RW'],
                'form_schema_json' => [],
                'is_active'        => true,
            ],
            [
                'kode_surat'       => '503',
                'nama_surat'       => 'Surat Keterangan Usaha',
                'template_file'    => 'surat.sku',
                'persyaratan_json' => ['Foto KTP', 'Foto Kartu Keluarga', 'Foto Tempat Usaha'],
                'form_schema_json' => [
                    ['name' => 'nama_usaha', 'label' => 'Nama Usaha', 'type' => 'text', 'required' => true],
                    ['name' => 'mulai_usaha', 'label' => 'Mulai Usaha (Tahun)', 'type' => 'number', 'required' => true],
                    ['name' => 'alamat_usaha', 'label' => 'Alamat Usaha', 'type' => 'text', 'required' => true],
                ],
                'is_active'        => true,
            ],
            [
                'kode_surat'       => '470-2',
                'nama_surat'       => 'Surat Keterangan Pindah',
                'template_file'    => 'surat.skpd',
                'persyaratan_json' => [
                    'Foto KTP',
                    'Foto Kartu Keluarga',
                    'Foto KTP Pengikut (jika ada)',
                    'Pengantar RT/RW',
                ],
                'form_schema_json' => [
                    ['name' => 'pindah_desa', 'label' => 'Pindah ke Kel/Desa', 'type' => 'text', 'required' => true],
                    ['name' => 'pindah_kecamatan', 'label' => 'Pindah ke Kecamatan', 'type' => 'text', 'required' => true],
                    ['name' => 'pindah_kabupaten', 'label' => 'Pindah ke Kabupaten/Kota', 'type' => 'text', 'required' => true],
                    ['name' => 'pindah_provinsi', 'label' => 'Pindah ke Provinsi', 'type' => 'text', 'required' => true],
                    ['name' => 'tanggal_pindah', 'label' => 'Tanggal Pindah', 'type' => 'date', 'required' => true],
                    ['name' => 'alasan_pindah', 'label' => 'Alasan Pindah', 'type' => 'text', 'required' => true],
                    ['name' => 'pendidikan_terakhir', 'label' => 'Pendidikan Terakhir', 'type' => 'selection', 'required' => true],
                    [
                        'name'     => 'pengikut',
                        'label'    => 'Pengikut (Anggota Keluarga yang Ikut Pindah)',
                        'type'     => 'repeater',
                        'required' => false,
                        'fields'   => [
                            ['name' => 'hubungan_keluarga', 'label' => 'Hubungan Keluarga', 'type' => 'text', 'required' => true],
                            ['name' => 'nik', 'label' => 'No. KTP/NIK', 'type' => 'number', 'required' => true],
                            ['name' => 'pendidikan_terakhir', 'label' => 'Pendidikan Terakhir', 'type' => 'selection', 'required' => true]
                        ],
                    ],
                ],
                'is_active'        => true,
            ],
            [
                'kode_surat'       => '440',
                'nama_surat'       => 'Surat Keterangan Penghasilan',
                'template_file'    => 'surat.skph',
                'persyaratan_json' => [
                    'Foto KTP Orang Tua/Wali',
                    'Foto Kartu Keluarga',
                    'Surat Pernyataan Penghasilan Orang Tua (Bermaterai & Diketahui Kepala Dusun)',
                ],
                'form_schema_json' => [
                    ['name' => 'nik_ayah', 'label' => 'NIK Ayah', 'type' => 'text', 'required' => true],
                    ['name' => 'penghasilan_ayah', 'label' => 'Penghasilan Ayah per Bulan (Rp)', 'type' => 'text', 'required' => true],
                    ['name' => 'nik_ibu', 'label' => 'NIK Ibu', 'type' => 'text', 'required' => true],
                    ['name' => 'penghasilan_ibu', 'label' => 'Penghasilan Ibu per Bulan (Rp)', 'type' => 'text', 'required' => true],
                ],
                'is_active'        => true,
            ],
            [
                'kode_surat'       => '474-2',
                'nama_surat'       => 'Surat Keterangan Domisili',
                'template_file'    => 'surat.skd',
                'persyaratan_json' => ['Foto KTP', 'Foto Kartu Keluarga', 'Pengantar RT/RW / Kepala Dusun'],
                'form_schema_json' => [
                    ['name' => 'dusun_domisili', 'label' => 'Dusun Tempat Domisili', 'type' => 'text', 'required' => true],
                ],
                'is_active'        => true,
            ],
            [
                'kode_surat'       => '474-2',
                'nama_surat'       => 'Surat Keterangan Belum Menikah',
                'template_file'    => 'surat.skbm',
                'persyaratan_json' => [
                    'Foto KTP',
                    'Foto Kartu Keluarga',
                    'Surat Pernyataan Belum Menikah (Bermaterai & Diketahui Kepala Dusun)',
                ],
                'form_schema_json' => [],
                'is_active'        => true,
            ],
        ];

        foreach ($daftarSurat as $surat) {
            JenisSurat::updateOrCreate(
                ['template_file' => $surat['template_file']],
                $surat
            );
        }
    }
}
