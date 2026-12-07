<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use App\Models\PengajuanSurat;
use Barryvdh\DomPDF\Facade\Pdf;

class sendEmailToMasyarakat extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct()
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
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        $data = $notifiable;
        $pdf = Pdf::loadView('documents.' . $notifiable->jenis_surat->kode_surat, compact('data'));
        $rawData = $pdf->output();
        $name_pdf = $notifiable->penduduk->nama_lengkap.'.pdf';
        $kontakDesa = '0823239023343';
        return (new MailMessage)
            ->subject('Desa Bonne-Bonne, Dokumen ' . $notifiable->jenis_surat->nama_surat . ' Anda Telah Terbit')
            ->view('emails.uiEmailMasyarakat',compact('data', 'kontakDesa'))
            ->attachData($rawData,$name_pdf,['mime' => 'application/pdf']);
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            //
        ];
    }
}
