<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pembaruan Status Pengaduan - {{ $data->nomor_tiket }}</title>
</head>

@php
    $warnaStatus = match ($data->status) {
        'Diproses' => ['bg' => '#e0f2fe', 'border' => '#bae6fd', 'text' => '#0369a1'],
        'Selesai' => ['bg' => '#d1fae5', 'border' => '#a7f3d0', 'text' => '#047857'],
        'Ditolak' => ['bg' => '#fee2e2', 'border' => '#fecaca', 'text' => '#b91c1c'],
        default => ['bg' => '#fef3c7', 'border' => '#fde68a', 'text' => '#b45309'],
    };
    $kalimatStatus = match ($data->status) {
        'Diproses' => 'sedang ditindaklanjuti oleh petugas Pemerintah Desa Bonne-Bonne.',
        'Selesai' => 'telah selesai ditangani oleh Pemerintah Desa Bonne-Bonne.',
        'Ditolak' => 'tidak dapat kami tindak lanjuti. Alasan dan penjelasannya dapat Anda baca pada tanggapan petugas di bawah ini.',
        default => 'telah kami terima dan sedang menunggu peninjauan petugas.',
    };
@endphp

<body
    style="margin: 0; padding: 0; background-color: #f2ede7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #292524; -webkit-font-smoothing: antialiased;">

    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
        style="background-color: #f2ede7; padding: 28px 12px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                    style="max-width: 620px;">

                    <!-- TILE 1: KOP INSTANSI -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                style="background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px; overflow: hidden;">
                                <tr>
                                    <td style="background-color: #96816c; padding: 10px 24px;">
                                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                                            <tr>
                                                <td style="vertical-align: middle;">
                                                    <span
                                                        style="font-size: 10px; font-weight: 700; letter-spacing: 0.9px; text-transform: uppercase; color: #ffffff;">
                                                        Layanan Pengaduan Masyarakat
                                                    </span>
                                                </td>
                                                <td align="right" style="vertical-align: middle;">
                                                    <span
                                                        style="display: inline-block; background-color: rgba(255, 255, 255, 0.2); color: #ffffff; font-size: 10px; font-weight: 700; letter-spacing: 0.6px; padding: 3px 10px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.35);">
                                                        PEMBARUAN STATUS
                                                    </span>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 22px 24px;">
                                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                                            <tr>
                                                <td style="width: 62px; vertical-align: middle; padding-right: 14px;">
                                                    <img src="{{ asset('img/Logo_Kementerian_Desa_dan_Pembangunan_Daerah_Tertinggal_Republik_Indonesia_(2024).svg.webp') }}"
                                                        alt="Logo Instansi" width="54"
                                                        style="display: block; width: 54px; height: auto; border: 0;">
                                                </td>
                                                <td style="vertical-align: middle; text-align: left;">
                                                    <p
                                                        style="margin: 0; font-size: 10.5px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #78716c;">
                                                        Pemerintah Kabupaten Polewali Mandar &bull; Kec. Mapilli
                                                    </p>
                                                    <h1
                                                        style="margin: 3px 0 0 0; font-size: 17px; font-weight: 800; letter-spacing: 0.3px; text-transform: uppercase; color: #1c1917;">
                                                        Pemerintah Desa Bonne-Bonne
                                                    </h1>
                                                    <p
                                                        style="margin: 4px 0 0 0; font-size: 11px; line-height: 1.45; color: #57534e;">
                                                        Jl. Poros Majene, Desa Bonne-Bonne, Kec. Mapilli, Kab. Polewali Mandar, Sulawesi Barat 91359
                                                        @if (!empty($kontakDesa))
                                                            <br>{{ $kontakDesa }}
                                                        @endif
                                                    </p>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td height="12" style="font-size: 0; line-height: 0;">&nbsp;</td>
                    </tr>

                    <!-- ROW 2: NOMOR TIKET & STATUS -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                                <tr>
                                    <td width="49%"
                                        style="vertical-align: top; background-color: #96816c; border: 1px solid #85705b; border-radius: 16px; padding: 18px 20px; color: #ffffff;">
                                        <p
                                            style="margin: 0 0 6px 0; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #f4ede6;">
                                            Nomor Tiket Pengaduan
                                        </p>
                                        <p
                                            style="margin: 0 0 8px 0; font-size: 14px; font-weight: 800; font-family: 'Courier New', Courier, monospace; color: #ffffff; word-break: break-all;">
                                            {{ $data->nomor_tiket }}
                                        </p>
                                        <p style="margin: 0; font-size: 11px; color: #f4ede6;">
                                            Diajukan {{ \Carbon\Carbon::parse($data->created_at)->locale('id')->translatedFormat('d F Y') }}
                                        </p>
                                    </td>

                                    <td width="2%" style="min-width: 12px; font-size: 0; line-height: 0;">&nbsp;</td>

                                    <td width="49%"
                                        style="vertical-align: top; background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px; padding: 18px 20px;">
                                        <p
                                            style="margin: 0 0 8px 0; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #78716c;">
                                            Status Terbaru
                                        </p>
                                        <span
                                            style="display: inline-block; background-color: {{ $warnaStatus['bg'] }}; border: 1px solid {{ $warnaStatus['border'] }}; color: {{ $warnaStatus['text'] }}; font-size: 13px; font-weight: 800; padding: 4px 12px; border-radius: 8px;">
                                            {{ $data->status }}
                                        </span>
                                        <p style="margin: 8px 0 0 0; font-size: 11px; color: #5d4934; font-weight: 600;">
                                            Diperbarui {{ \Carbon\Carbon::parse($data->responded_at ?? now())->locale('id')->translatedFormat('d F Y, H:i') }}
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td height="12" style="font-size: 0; line-height: 0;">&nbsp;</td>
                    </tr>

                    <!-- TILE 3: SURAT PEMBERITAHUAN -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                style="background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px;">
                                <tr>
                                    <td style="padding: 22px 24px;">
                                        <div
                                            style="display: inline-block; background-color: #faf4ee; border: 1px solid #e2d5c9; border-radius: 8px; padding: 6px 12px; margin-bottom: 16px;">
                                            <span style="font-size: 11px; font-weight: 700; color: #5d4934;">
                                                Perihal: Pembaruan Status Pengaduan
                                            </span>
                                        </div>

                                        <p style="margin: 0 0 12px 0; font-size: 13.5px; line-height: 1.55; color: #1c1917;">
                                            Kepada Yth.<br>
                                            <strong>Sdr/i. {{ $data->nama_pelapor ?: 'Pelapor' }}</strong><br>
                                            <span style="font-size: 12px; color: #78716c;">di Tempat</span>
                                        </p>

                                        <p style="margin: 0 0 10px 0; font-size: 13.5px; line-height: 1.6; color: #292524;">
                                            Dengan hormat,
                                        </p>

                                        <p
                                            style="margin: 0; font-size: 13.5px; line-height: 1.68; color: #292524; text-align: justify;">
                                            Terima kasih telah menyampaikan pengaduan kepada Pemerintah Desa Bonne-Bonne. Bersama ini kami beritahukan bahwa pengaduan Anda {{ $kalimatStatus }}
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td height="12" style="font-size: 0; line-height: 0;">&nbsp;</td>
                    </tr>

                    <!-- TILE 4: RINGKASAN PENGADUAN -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                style="background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px;">
                                <tr>
                                    <td style="padding: 18px 20px;">
                                        <p
                                            style="margin: 0 0 8px 0; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #96816c;">
                                            Ringkasan Pengaduan
                                        </p>
                                        <p style="margin: 0 0 8px 0; font-size: 13.5px; font-weight: 800; line-height: 1.45; color: #1c1917;">
                                            {{ $data->judul }}
                                        </p>
                                        <span
                                            style="display: inline-block; background-color: #faf4ee; border: 1px solid #e2d5c9; color: #5d4934; font-size: 10.5px; font-weight: 700; padding: 3px 9px; border-radius: 6px;">
                                            {{ $data->kategori }}
                                        </span>
                                        @if (!empty($data->lokasi))
                                            <p style="margin: 10px 0 0 0; font-size: 12px; color: #57534e;">
                                                Lokasi: {{ $data->lokasi }}
                                            </p>
                                        @endif
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td height="12" style="font-size: 0; line-height: 0;">&nbsp;</td>
                    </tr>

                    <!-- TILE 5: TANGGAPAN PETUGAS & PENUTUP -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                style="background-color: #faf4ee; border: 1px solid #d6c5b5; border-radius: 16px;">
                                <tr>
                                    <td style="padding: 20px 24px;">
                                        <p
                                            style="margin: 0 0 6px 0; font-size: 11px; font-weight: 800; letter-spacing: 0.7px; text-transform: uppercase; color: #5d4934;">
                                            Tanggapan Petugas
                                        </p>
                                        <p style="margin: 0 0 6px 0; font-size: 12.5px; line-height: 1.6; color: #44403c; white-space: pre-line;">{{ $data->tanggapan_admin ?: 'Belum ada tanggapan tertulis dari petugas.' }}</p>
                                        @if (!empty($data->admin?->nama_operator))
                                            <p style="margin: 0 0 16px 0; font-size: 11px; color: #78716c; font-weight: 600;">
                                                &mdash; {{ $data->admin->nama_operator }}
                                            </p>
                                        @endif

                                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                            style="border-top: 1px solid #e2d5c9; padding-top: 14px; margin-top: 10px;">
                                            <tr>
                                                <td style="text-align: left; font-size: 12.5px; line-height: 1.55; color: #292524;">
                                                    Simpan nomor tiket <strong style="font-family: 'Courier New', Courier, monospace;">{{ $data->nomor_tiket }}</strong> sebagai rujukan apabila Anda ingin menanyakan perkembangan pengaduan ini.<br><br>
                                                    Hormat kami,<br>
                                                    <strong style="color: #5d4934;">Layanan Pengaduan Masyarakat</strong> &bull;
                                                    <span style="color: #57534e;">Pemerintah Desa Bonne-Bonne</span>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td height="12" style="font-size: 0; line-height: 0;">&nbsp;</td>
                    </tr>

                    <!-- TILE 6: FOOTER -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                style="background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px;">
                                <tr>
                                    <td style="padding: 16px 24px;">
                                        <p style="margin: 0 0 4px 0; font-size: 11px; font-weight: 700; color: #5d4934;">
                                            Catatan Resmi &amp; Perlindungan Data Pribadi
                                        </p>
                                        <p
                                            style="margin: 0; font-size: 10.5px; line-height: 1.55; color: #78716c; text-align: justify;">
                                            Surat elektronik ini dikirim secara otomatis melalui Sistem Informasi Pelayanan Desa Bonne-Bonne karena alamat email ini dicantumkan saat mengirim pengaduan. Mohon tidak membalas email ini. Apabila Anda merasa tidak pernah mengirim pengaduan tersebut, abaikan pesan ini atau hubungi Kantor Sekretariat Desa pada jam kerja pelayanan.
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>

</body>

</html>
