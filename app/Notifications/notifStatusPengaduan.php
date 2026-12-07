<?php

namespace App\Notifications;

use App\Models\Pengaduan;
use App\Models\Profil_Desa;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class notifStatusPengaduan extends Notification
{
    public function __construct(public Pengaduan $pengaduan)
    {
    }

    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $data = $this->pengaduan->loadMissing('admin:id,nama_operator');
        $kontakDesa = Profil_Desa::where('key', 'kontak-desa')->first()?->data_value['telepon'] ?? null;
        return (new MailMessage)
            ->subject("Desa Bonne-Bonne, Status Pengaduan {$data->nomor_tiket}: {$data->status}")
            ->view('emails.uiEmailPengaduan', compact('data', 'kontakDesa'));
    }
}
