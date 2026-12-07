<?php

namespace Database\Seeders;

use App\Models\JenisSurat;
use App\Models\PengajuanSurat;
use App\Models\Penduduk;
use App\Models\User;
use App\Notifications\notificationKades;
use App\Notifications\notificationSekdes;
use App\Notifications\notifKasiPelayanan;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Str;

class NotificationSeeder extends Seeder
{
    private const PREFIX_DUMMY = 'REG-DUMMY-';

    // Status pengajuan dummy; Disetujui dilewati karena butuh tanda tangan & PDF asli.
    private const STATUS_DUMMY = [
        'Pending', 'Pending', 'Pending',
        'Diverifikasi_Pelayanan', 'Diverifikasi_Pelayanan',
        'Diparaf', 'Diparaf',
        'Ditolak',
    ];

    public function run(): void
    {
        $kasi   = User::where('role', 'kasi_pelayanan')->where('is_active', 1)->get();
        $sekdes = User::where('role', 'sekdes')->where('is_active', 1)->first();
        $kades  = User::where('role', 'kades')->where('is_active', 1)->first();
        if ($kasi->isEmpty() || !$sekdes || !$kades) {
            throw new \RuntimeException('Jalankan UserSeeder dulu: butuh akun kasi_pelayanan, sekdes, dan kades yang aktif.');
        }
        if (!Penduduk::exists() || !JenisSurat::exists()) {
            throw new \RuntimeException('Data penduduk / jenis surat kosong, jalankan seeder-nya dulu.');
        }

        DB::transaction(function () use ($kasi, $sekdes, $kades) {
            DB::table('notifications')->delete();
            PengajuanSurat::where('nomor_pengajuan', 'like', self::PREFIX_DUMMY . '%')->delete();

            $this->buatPengajuanDummy($kasi->first(), $sekdes);

            // Ikuti alur PenyuratanController: pengajuan baru -> kasi, diverifikasi -> sekdes, diparaf -> kades
            PengajuanSurat::with(['penduduk', 'jenis_surat'])->orderBy('created_at')->get()->each(function ($p) use ($kasi, $sekdes, $kades) {
                foreach ($kasi as $user) {
                    $this->kirim($user, new notifKasiPelayanan($p), $p->created_at);
                }
                if ($p->verified_at_pelayanan) {
                    $this->kirim($sekdes, new notificationSekdes($p), Carbon::parse($p->verified_at_pelayanan));
                }
                if ($p->paraf_at) {
                    $this->kirim($kades, new notificationKades($p), Carbon::parse($p->paraf_at));
                }
            });
        });
    }

    private function buatPengajuanDummy(User $kasi, User $sekdes): void
    {
        $pendudukIds = Penduduk::pluck('id');
        $jenisSuratIds = JenisSurat::pluck('id');

        foreach (self::STATUS_DUMMY as $i => $status) {
            // Tersebar dalam 2 hari terakhir supaya tampil sebagai notifikasi "belum dibaca"
            $dibuat = now()->subHours(48 - $i * 5);
            $diverifikasi = in_array($status, ['Diverifikasi_Pelayanan', 'Diparaf']) ? $dibuat->copy()->addHour() : null;
            $diparaf = $status === 'Diparaf' ? $dibuat->copy()->addHours(2) : null;

            PengajuanSurat::create([
                'nomor_pengajuan'       => self::PREFIX_DUMMY . str_pad($i + 1, 2, '0', STR_PAD_LEFT),
                'penduduk_id'           => $pendudukIds->random(),
                'jenis_surat_id'        => $jenisSuratIds->random(),
                'email'                 => 'warga.dummy' . ($i + 1) . '@example.com',
                'dokumen_syarat_json'   => [],
                'status'                => $status,
                'verified_by_pelayanan' => $diverifikasi ? $kasi->id : null,
                'verified_at_pelayanan' => $diverifikasi,
                // nomor_surat sengaja null: generateNomorSurat() menghitung surat bernomor, dummy tidak boleh menggeser urutannya
                'paraf_by_user_id'      => $diparaf ? $sekdes->id : null,
                'paraf_at'              => $diparaf,
                'rejected_by'           => $status === 'Ditolak' ? $kasi->id : null,
                'rejected_at'           => $status === 'Ditolak' ? $dibuat->copy()->addHour() : null,
                'alasan_penolakan'      => $status === 'Ditolak' ? 'Dokumen persyaratan tidak lengkap.' : null,
                'created_at'            => $dibuat,
                'updated_at'            => $diparaf ?? $diverifikasi ?? $dibuat,
            ]);
        }
    }

    private function kirim(User $user, $notif, Carbon $waktu): void
    {
        $notif->id = (string) Str::uuid();
        // hanya channel database: notifKasiPelayanan juga punya channel mail, jangan kirim email sungguhan
        Notification::sendNow($user, $notif, ['database']);

        DB::table('notifications')->where('id', $notif->id)->update([
            'created_at' => $waktu,
            'updated_at' => $waktu,
            // notifikasi lebih dari 3 hari dianggap sudah dibaca
            'read_at'    => $waktu->lt(now()->subDays(3)) ? $waktu->copy()->addHour() : null,
        ]);
    }
}
