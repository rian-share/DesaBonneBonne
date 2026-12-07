<?php

namespace App\Notifications;

use App\Models\PengajuanSurat;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class notifKasiPelayanan extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct(public PengajuanSurat $pengajuan)
    {
        //
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        $data = $this->pengajuan;
        $namaKasi = $notifiable->nama_operator;
        $urlVerifikasi = route('admin.layanan.penyuratan',['no_reg' => $this->pengajuan->nomor_pengajuan]);
        return (new MailMessage)
            ->subject('Permintaan Surat Baru Dari Penduduk Dengan NIK: '.$this->pengajuan->penduduk->nik)
            ->view('emails.uiEmailKasiPelayanan', compact('data', 'namaKasi', 'urlVerifikasi'));
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'pengajuan_id' => $this->pengajuan->id,
            'nama_pengaju' => $this->pengajuan->penduduk->nama_lengkap,
            'judul' => $this->pengajuan->jenis_surat->nama_surat,
            'nomor_pengajuan' => $this->pengajuan->nomor_pengajuan,
            'pesan' => 'Pengajuan surat baru menunggu verifikasi Anda.',
            'url' => route('admin.layanan.penyuratan',['no_reg' => $this->pengajuan->nomor_pengajuan])     
        ];
    }
}
