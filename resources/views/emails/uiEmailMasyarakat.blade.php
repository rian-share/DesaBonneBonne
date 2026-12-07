<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Penerbitan Dokumen Resmi - {{ $data->jenis_surat->nama_surat ?? 'Surat Keterangan' }}</title>
</head>

<body
    style="margin: 0; padding: 0; background-color: #f2ede7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #292524; -webkit-font-smoothing: antialiased;">

    <!-- Canvas Utama -->
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
        style="background-color: #f2ede7; padding: 28px 12px;">
        <tr>
            <td align="center">

                <!-- Bento Grid Container (Max 620px) -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                    style="max-width: 620px;">

                    <!-- ========================================================= -->
                    <!-- BENTO TILE 1 (FULL): HERO KOP INSTANSI RESMI DESA         -->
                    <!-- ========================================================= -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                style="background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px; overflow: hidden;">
                                <!-- Top Accent Strip -->
                                <tr>
                                    <td style="background-color: #96816c; padding: 10px 24px;">
                                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                                            <tr>
                                                <td style="vertical-align: middle;">
                                                    <span
                                                        style="font-size: 10px; font-weight: 700; letter-spacing: 0.9px; text-transform: uppercase; color: #ffffff;">
                                                        Layanan Administrasi Digital Desa
                                                    </span>
                                                </td>
                                                <td align="right" style="vertical-align: middle;">
                                                    <span
                                                        style="display: inline-block; background-color: rgba(255, 255, 255, 0.2); color: #ffffff; font-size: 10px; font-weight: 700; letter-spacing: 0.6px; padding: 3px 10px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.35);">
                                                        RESMI &bull; TERBIT
                                                    </span>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                <!-- Kop Instansi -->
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

                    <!-- Gutter 12px -->
                    <tr>
                        <td height="12" style="font-size: 0; line-height: 0;">&nbsp;</td>
                    </tr>

                    <!-- ========================================================= -->
                    <!-- BENTO ROW 2 (2 KOLOM): NOMOR SURAT & WAKTU TERBIT         -->
                    <!-- ========================================================= -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                                <tr>
                                    <!-- Bento Tile 2A: Nomor Surat (Accent Card) -->
                                    <td width="49%"
                                        style="vertical-align: top; background-color: #96816c; border: 1px solid #85705b; border-radius: 16px; padding: 18px 20px; color: #ffffff;">
                                        <p
                                            style="margin: 0 0 6px 0; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #f4ede6;">
                                            Nomor Surat Resmi
                                        </p>
                                        <p
                                            style="margin: 0 0 8px 0; font-size: 14px; font-weight: 800; font-family: 'Courier New', Courier, monospace; color: #ffffff; word-break: break-all;">
                                            {{ $data->nomor_surat ?? ($data->nomor_pengajuan ?? '-') }}
                                        </p>
                                        <p style="margin: 0; font-size: 11px; color: #f4ede6;">
                                            Reg: <span style="font-family: 'Courier New', Courier, monospace;">{{ $data->nomor_pengajuan ?? '-' }}</span>
                                        </p>
                                    </td>

                                    <!-- Spacer Tengah 12px -->
                                    <td width="2%" style="min-width: 12px; font-size: 0; line-height: 0;">&nbsp;</td>

                                    <!-- Bento Tile 2B: Tanggal Terbit & Lampiran -->
                                    <td width="49%"
                                        style="vertical-align: top; background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px; padding: 18px 20px;">
                                        <p
                                            style="margin: 0 0 6px 0; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #78716c;">
                                            Tanggal &amp; Lampiran
                                        </p>
                                        <p style="margin: 0 0 8px 0; font-size: 14px; font-weight: 800; color: #1c1917;">
                                            {{ \Carbon\Carbon::parse($data->signed_at ?? ($pengajuan->signed_at ?? now()))->locale('id')->translatedFormat('d F Y') }}
                                        </p>
                                        <p style="margin: 0; font-size: 11px; color: #5d4934; font-weight: 600;">
                                            1 Berkas Elektronik (PDF)
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Gutter 12px -->
                    <tr>
                        <td height="12" style="font-size: 0; line-height: 0;">&nbsp;</td>
                    </tr>

                    <!-- ========================================================= -->
                    <!-- BENTO TILE 3 (FULL): SURAT PENGANTAR RESMI                -->
                    <!-- ========================================================= -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                style="background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px;">
                                <tr>
                                    <td style="padding: 22px 24px;">
                                        <!-- Pill Perihal -->
                                        <div
                                            style="display: inline-block; background-color: #faf4ee; border: 1px solid #e2d5c9; border-radius: 8px; padding: 6px 12px; margin-bottom: 16px;">
                                            <span
                                                style="font-size: 11px; font-weight: 700; color: #5d4934;">
                                                Perihal: Penyampaian {{ $data->jenis_surat->nama_surat ?? 'Dokumen Surat Resmi' }}
                                            </span>
                                        </div>

                                        <p style="margin: 0 0 12px 0; font-size: 13.5px; line-height: 1.55; color: #1c1917;">
                                            Kepada Yth.<br>
                                            <strong>Sdr/i. {{ $data->penduduk->nama_lengkap ?? 'Pemohon' }}</strong><br>
                                            <span style="font-size: 12px; color: #78716c;">di Tempat</span>
                                        </p>

                                        <p style="margin: 0 0 10px 0; font-size: 13.5px; line-height: 1.6; color: #292524;">
                                            Dengan hormat,
                                        </p>

                                        <p
                                            style="margin: 0; font-size: 13.5px; line-height: 1.68; color: #292524; text-align: justify;">
                                            Berdasarkan permohonan pelayanan administrasi yang telah diajukan kepada Pemerintah Desa Bonne-Bonne, bersama ini kami sampaikan bahwa dokumen permohonan Anda telah selesai diverifikasi dan disahkan secara resmi dalam format <strong>PDF</strong>.
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Gutter 12px -->
                    <tr>
                        <td height="12" style="font-size: 0; line-height: 0;">&nbsp;</td>
                    </tr>

                    <!-- ========================================================= -->
                    <!-- BENTO ROW 4 (2 KOLOM): IDENTITAS PEMOHON & PENGESAHAN     -->
                    <!-- ========================================================= -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                                <tr>
                                    <!-- Bento Tile 4A: Subjek / Pemohon -->
                                    <td width="49%"
                                        style="vertical-align: top; background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px; padding: 18px 20px;">
                                        <p
                                            style="margin: 0 0 8px 0; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #96816c;">
                                            Identitas Pemohon
                                        </p>
                                        <p style="margin: 0 0 4px 0; font-size: 13.5px; font-weight: 800; color: #1c1917;">
                                            {{ $data->penduduk->nama_lengkap ?? '-' }}
                                        </p>
                                        <p
                                            style="margin: 0 0 10px 0; font-size: 12px; font-family: 'Courier New', Courier, monospace; color: #57534e;">
                                            NIK: {{ $data->penduduk->nik ?? '-' }}
                                        </p>
                                        <span
                                            style="display: inline-block; background-color: #faf4ee; border: 1px solid #e2d5c9; color: #5d4934; font-size: 10.5px; font-weight: 700; padding: 3px 9px; border-radius: 6px;">
                                            {{ $data->jenis_surat->nama_surat ?? 'Surat Keterangan' }}
                                        </span>
                                    </td>

                                    <!-- Spacer Tengah 12px -->
                                    <td width="2%" style="min-width: 12px; font-size: 0; line-height: 0;">&nbsp;</td>

                                    <!-- Bento Tile 4B: Status Pengesahan -->
                                    <td width="49%"
                                        style="vertical-align: top; background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px; padding: 18px 20px;">
                                        <p
                                            style="margin: 0 0 8px 0; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #96816c;">
                                            Pengesahan Dokumen
                                        </p>
                                        @php
                                            $labelPengesahan = match ($data->jenis_pengesahan ?? 'Langsung') {
                                                'Atas_Nama' => 'Atas Nama (a.n.) Kepala Desa',
                                                'Plt' => 'Pelaksana Tugas (Plt.) Kepala Desa',
                                                'Plh' => 'Pelaksana Harian (Plh.) Kepala Desa',
                                                default => 'Ditandatangani Langsung oleh Kepala Desa',
                                            };
                                        @endphp
                                        <p style="margin: 0 0 6px 0; font-size: 13px; font-weight: 700; line-height: 1.45; color: #1c1917;">
                                            {{ $labelPengesahan }}
                                        </p>
                                        @if (!empty($data->penanda_tangan?->nama_operator))
                                            <p style="margin: 0; font-size: 12px; color: #5d4934; font-weight: 600;">
                                                Pejabat: {{ $data->penanda_tangan->nama_operator }}
                                            </p>
                                        @endif
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Gutter 12px -->
                    <tr>
                        <td height="12" style="font-size: 0; line-height: 0;">&nbsp;</td>
                    </tr>

                    <!-- ========================================================= -->
                    <!-- BENTO TILE 5 (FULL): KETERANGAN LAMPIRAN PDF & PENUTUP    -->
                    <!-- ========================================================= -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                style="background-color: #faf4ee; border: 1px solid #d6c5b5; border-radius: 16px;">
                                <tr>
                                    <td style="padding: 20px 24px;">
                                        <p
                                            style="margin: 0 0 6px 0; font-size: 11px; font-weight: 800; letter-spacing: 0.7px; text-transform: uppercase; color: #5d4934;">
                                            Keterangan Berkas Lampiran (PDF)
                                        </p>
                                        <p style="margin: 0 0 16px 0; font-size: 12.5px; line-height: 1.6; color: #44403c;">
                                            Berkas dokumen asli dalam format <strong>PDF</strong> terlampir pada bagian bawah email ini. Dokumen tersebut merupakan salinan sah yang diterbitkan secara elektronik oleh Pemerintah Desa Bonne-Bonne dan dapat langsung dicetak menggunakan kertas ukuran <strong>A4/F4</strong> sesuai kebutuhan administrasi Anda.
                                        </p>

                                        <!-- Penutup Rata Kiri Penuh -->
                                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                            style="border-top: 1px solid #e2d5c9; padding-top: 14px;">
                                            <tr>
                                                <td style="text-align: left; font-size: 12.5px; line-height: 1.55; color: #292524;">
                                                    Demikian pemberitahuan ini disampaikan. Atas perhatiannya, kami ucapkan terima kasih.<br><br>
                                                    Hormat kami,<br>
                                                    <strong style="color: #5d4934;">Pelayanan Administrasi Umum</strong> &bull;
                                                    <span style="color: #57534e;">Pemerintah Desa Bonne-Bonne</span>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Gutter 12px -->
                    <tr>
                        <td height="12" style="font-size: 0; line-height: 0;">&nbsp;</td>
                    </tr>

                    <!-- ========================================================= -->
                    <!-- BENTO TILE 6 (FULL): FOOTER PRIVASI & KEAMANAN DATA       -->
                    <!-- ========================================================= -->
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
                                            Surat elektronik ini dikirim secara otomatis melalui Sistem Informasi Pelayanan Administrasi Desa Bonne-Bonne. Dokumen terlampir memuat informasi kependudukan yang bersifat rahasia. Mohon menjaga kerahasiaan berkas dan tidak menyebarluaskannya kepada pihak yang tidak berkepentingan. Apabila terdapat kekeliruan penulisan data, silakan menghubungi Kantor Sekretariat Desa pada jam kerja pelayanan.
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