<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class UserSeeder extends Seeder
{
    // Satu akun per role. Password default: "password" (otomatis di-hash oleh cast model).
    // NIP fiktif berformat 18 digit (tgl lahir + TMT + jenis kelamin + urut), ganti dengan NIP asli.
    private const AKUN = [
        ['role' => 'kades',             'nama_operator' => 'Kepala Desa',        'jabatan' => 'Kepala Desa',                 'username' => 'kades', 'nip_nipd' => '197805122008011003'],
        ['role' => 'sekdes',            'nama_operator' => 'Sekretaris Desa',    'jabatan' => 'Sekretaris Desa',             'username' => 'sekdes', 'nip_nipd' => '198203172010012005'],
        ['role' => 'kaur_perencanaan',  'nama_operator' => 'Kaur Perencanaan',   'jabatan' => 'Kepala Urusan Perencanaan',   'username' => 'kaur.perencanaan', 'nip_nipd' => '198709242014031002'],
        ['role' => 'kaur_keuangan',     'nama_operator' => 'Kaur Keuangan',      'jabatan' => 'Kepala Urusan Keuangan',      'username' => 'kaur.keuangan', 'nip_nipd' => '199001082015032004'],
        ['role' => 'kasi_pemerintahan', 'nama_operator' => 'Kasi Pemerintahan',  'jabatan' => 'Kepala Seksi Pemerintahan',   'username' => 'kasi.pemerintahan', 'nip_nipd' => '198511302012121001'],
        ['role' => 'kasi_kesra',        'nama_operator' => 'Kasi Kesra',         'jabatan' => 'Kepala Seksi Kesejahteraan',  'username' => 'kasi.kesra', 'nip_nipd' => '199204152019032006'],
        ['role' => 'kasi_pelayanan',    'nama_operator' => 'Kasi Pelayanan',     'jabatan' => 'Kepala Seksi Pelayanan',      'username' => 'kasi.pelayanan', 'nip_nipd' => '199308202020121003'],
    ];

    public function run(): void
    {
        DB::transaction(function () {
            $ids = collect(self::AKUN)->map(fn ($akun) => User::updateOrCreate(
                ['username' => $akun['username']],
                $akun + [
                    'email'     => str_replace('.', '_', $akun['username']) . '@bonnebonne.desa.id',
                    'password'  => 'password',
                    'is_active' => true,
                ],
            )->id);

            $lama = User::whereNotIn('id', $ids)->pluck('id');
            $kadesId = User::where('username', 'kades')->value('id');

            // artikel.penulis_id restrictOnDelete: pindahkan ke kades baru agar artikel tidak ikut hilang
            DB::table('artikel')->whereIn('penulis_id', $lama)->update(['penulis_id' => $kadesId]);
            DB::table('potensi_desa')->whereIn('penulis_id', $lama)->update(['penulis_id' => $kadesId]);
            // notifications polimorfik tanpa FK: hapus manual supaya tidak yatim
            DB::table('notifications')->where('notifiable_type', User::class)->whereIn('notifiable_id', $lama)->delete();

            User::whereIn('id', $lama)->delete();
        });
    }
}
