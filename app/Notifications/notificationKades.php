<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use App\Models\PengajuanSurat;

class notificationKades extends Notification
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
        return ['database'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->line('The introduction to the notification.')
            ->action('Notification Action', url('/'))
            ->line('Thank you for using our application!');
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
            'pesan' => 'Sudah diparaf Sekretaris Desa, menunggu tanda tangan Anda.',
            'url' => route('admin.layanan.penyuratan', ['no_reg' => $this->pengajuan->nomor_pengajuan])
        ];
    }
}
