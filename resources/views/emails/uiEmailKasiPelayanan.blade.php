<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pengajuan Surat Baru - {{ $data->jenis_surat->nama_surat ?? 'Permohonan Warga' }}</title>
</head>

<body
    style="margin: 0; padding: 0; background-color: #f2ede7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #292524; -webkit-font-smoothing: antialiased;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
        style="background-color: #f2ede7; padding: 28px 12px;">
        <tr>
            <td align="center">

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                    style="max-width: 620px;">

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
                                                        Notifikasi Internal &bull; Pelayanan Desa
                                                    </span>
                                                </td>
                                                <td align="right" style="vertical-align: middle;">
                                                    <span
                                                        style="display: inline-block; background-color: rgba(255, 255, 255, 0.2); color: #ffffff; font-size: 10px; font-weight: 700; letter-spacing: 0.6px; padding: 3px 10px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.35);">
                                                        PENGAJUAN BARU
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
                    <!-- BENTO ROW 2 (2 KOLOM): NOMOR REGISTRASI & WAKTU MASUK     -->
                    <!-- ========================================================= -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                                <tr>
                                    <td width="49%"
                                        style="vertical-align: top; background-color: #96816c; border: 1px solid #85705b; border-radius: 16px; padding: 18px 20px; color: #ffffff;">
                                        <p
                                            style="margin: 0 0 6px 0; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #f4ede6;">
                                            Nomor Registrasi Masuk
                                        </p>
                                        <p
                                            style="margin: 0 0 8px 0; font-size: 14px; font-weight: 800; font-family: 'Courier New', Courier, monospace; color: #ffffff; word-break: break-all;">
                                            {{ $data->nomor_pengajuan ?? '-' }}
                                        </p>
                                        <p style="margin: 0; font-size: 11px; color: #f4ede6;">
                                            Kode Jenis: <strong style="font-family: 'Courier New', Courier, monospace; color: #ffffff;">{{ $data->jenis_surat->kode_surat ?? 'SURAT' }}</strong>
                                        </p>
                                    </td>

                                    <!-- Spacer Tengah 12px -->
                                    <td width="2%" style="min-width: 12px; font-size: 0; line-height: 0;">&nbsp;</td>

                                    <!-- Bento Tile 2B: Waktu Masuk & Metode Pengambilan -->
                                    <td width="49%"
                                        style="vertical-align: top; background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px; padding: 18px 20px;">
                                        <p
                                            style="margin: 0 0 6px 0; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #78716c;">
                                            Waktu Masuk &amp; Metode
                                        </p>
                                        <p style="margin: 0 0 8px 0; font-size: 13.5px; font-weight: 800; color: #1c1917;">
                                            {{ \Carbon\Carbon::parse($data->created_at ?? now())->locale('id')->translatedFormat('d F Y, H:i') }} WITA
                                        </p>
                                        <p style="margin: 0; font-size: 11px; color: #5d4934; font-weight: 600;">
                                            {{ ($data->metode_pengambilan ?? '') === 'Softfile_Email' ? 'Permintaan: DiKirim Lewat Email' : 'Permintaan: Cetak di Kantor' }}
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
                                                Perihal: Verifikasi Permohonan {{ $data->jenis_surat->nama_surat ?? 'Surat Keterangan' }}
                                            </span>
                                        </div>

                                        <p style="margin: 0 0 12px 0; font-size: 13.5px; line-height: 1.55; color: #1c1917;">
                                            Kepada Yth.<br>
                                            <strong>{{ $namaKasi ?? 'Kepala Seksi (Kasi) Pelayanan' }}</strong><br>
                                            <span style="font-size: 12px; color: #78716c;">Pemerintah Desa Bonne-Bonne</span>
                                        </p>

                                        <p style="margin: 0 0 10px 0; font-size: 13.5px; line-height: 1.6; color: #292524;">
                                            Dengan hormat,
                                        </p>

                                        <p
                                            style="margin: 0; font-size: 13.5px; line-height: 1.68; color: #292524; text-align: justify;">
                                            Terdapat permohonan pelayanan administrasi surat baru dari masyarakat yang masuk ke dalam sistem dan saat ini berstatus <strong>Menunggu Verifikasi</strong>. Mohon kesediaan Bapak/Ibu untuk memeriksa kelengkapan data serta berkas persyaratan pemohon sebelum diteruskan ke tahap paraf Sekretaris Desa.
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
                    <!-- BENTO ROW 4 (2 KOLOM): SUBJEK SURAT & DETAIL PEMOHON      -->
                    <!-- ========================================================= -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                                <tr>
                                    <!-- Bento Tile 4A: Subjek Surat (Warga) -->
                                    <td width="49%"
                                        style="vertical-align: top; background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px; padding: 18px 20px;">
                                        <p
                                            style="margin: 0 0 8px 0; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #96816c;">
                                            Subjek Surat (Warga)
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

                                    <!-- Bento Tile 4B: Pemohon & Berkas Syarat -->
                                    <td width="49%"
                                        style="vertical-align: top; background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px; padding: 18px 20px;">
                                        <p
                                            style="margin: 0 0 8px 0; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #96816c;">
                                            Pemohon &amp; Kelengkapan
                                        </p>
                                        @php
                                            $hubungan = ($data->hubungan_pemohon ?? 'Diri_Sendiri') === 'Diri_Sendiri'
                                                ? 'Diajukan Diri Sendiri'
                                                : 'Perwakilan (' . str_replace('_', ' ', $data->hubungan_pemohon) . ')';
                                            $jumlahBerkas = is_array($data->dokumen_syarat_json ?? null)
                                                ? count($data->dokumen_syarat_json)
                                                : 0;
                                        @endphp
                                        <p style="margin: 0 0 4px 0; font-size: 13px; font-weight: 700; color: #1c1917;">
                                            {{ $hubungan }}
                                        </p>
                                        <p style="margin: 0 0 6px 0; font-size: 11.5px; color: #57534e;">
                                            Kontak: {{ $data->no_hp ?? ($data->email ?? '-') }}
                                        </p>
                                        <p style="margin: 0; font-size: 11.5px; color: #5d4934; font-weight: 700;">
                                            {{ $jumlahBerkas }} Berkas Syarat Terunggah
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
                    <!-- BENTO TILE 5 (FULL): TINDAK LANJUT VERIFIKASI & CTA       -->
                    <!-- ========================================================= -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                style="background-color: #faf4ee; border: 1px solid #d6c5b5; border-radius: 16px;">
                                <tr>
                                    <td style="padding: 20px 24px;">
                                        <p
                                            style="margin: 0 0 6px 0; font-size: 11px; font-weight: 800; letter-spacing: 0.7px; text-transform: uppercase; color: #5d4934;">
                                            Tindak Lanjut Verifikasi Berkas
                                        </p>
                                        <p style="margin: 0 0 16px 0; font-size: 12.5px; line-height: 1.6; color: #44403c;">
                                            Silakan buka panel administrasi pelayanan untuk meninjau keabsahan data kependudukan, memeriksa lampiran persyaratan, atau mengembalikan berkas apabila terdapat kekurangan.
                                        </p>

                                        <!-- Tombol CTA Utama -->
                                        <table role="presentation" cellspacing="0" cellpadding="0" border="0"
                                            style="margin-bottom: 18px;">
                                            <tr>
                                                <td style="border-radius: 10px; background-color: #96816c;">
                                                    <a href="{{ $urlVerifikasi ?? url('/admin/pengajuan-surat') }}"
                                                        target="_blank"
                                                        style="display: inline-block; padding: 11px 22px; font-size: 12.5px; font-weight: 700; color: #ffffff; text-decoration: none; border-radius: 10px; letter-spacing: 0.2px;">
                                                        Buka &amp; Verifikasi Berkas Sekarang &rarr;
                                                    </a>
                                                </td>
                                            </tr>
                                        </table>

                                        <!-- Penutup Rata Kiri Penuh -->
                                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                            style="border-top: 1px solid #e2d5c9; padding-top: 14px;">
                                            <tr>
                                                <td style="text-align: left; font-size: 12.5px; line-height: 1.55; color: #292524;">
                                                    Terima kasih atas perhatian dan tindak lanjutnya.<br><br>
                                                    Salam hormat,<br>
                                                    <strong style="color: #5d4934;">Sistem Informasi Pelayanan Administrasi</strong> &bull;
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
                    <!-- BENTO TILE 6 (FULL): FOOTER KEAMANAN DATA INTERNAL        -->
                    <!-- ========================================================= -->
                    <tr>
                        <td>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                style="background-color: #ffffff; border: 1px solid #e2d5c9; border-radius: 16px;">
                                <tr>
                                    <td style="padding: 16px 24px;">
                                        <p style="margin: 0 0 4px 0; font-size: 11px; font-weight: 700; color: #5d4934;">
                                            Pemberitahuan Sistem &amp; Kerahasiaan Data Warga
                                        </p>
                                        <p
                                            style="margin: 0; font-size: 10.5px; line-height: 1.55; color: #78716c; text-align: justify;">
                                            Pesan elektronik ini dikirim secara otomatis oleh Sistem Informasi Pelayanan Administrasi Desa Bonne-Bonne khusus kepada pejabat berwenang. Informasi kependudukan pemohon bersifat rahasia dan hanya digunakan untuk keperluan verifikasi pelayanan administrasi desa.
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