<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <title>Surat Keterangan Usaha</title>
    <style>
        @page {
            size: A4 portrait;
            margin: 1.5cm 2cm 1.5cm 2cm;
        }

        body {
            font-family: 'Times New Roman', Times, serif;
            font-size: 12pt;
            line-height: 1.4;
            color: #000000;
            margin: 0;
            padding: 0;
        }

        /* Kop Surat */
        .kop-table {
            width: 100%;
            border-collapse: collapse;
        }

        .kop-logo {
            width: 85px;
            text-align: left;
            vertical-align: middle;
        }

        .kop-logo img {
            width: 75px;
            height: auto;
        }

        .kop-text {
            text-align: center;
            vertical-align: middle;
            padding-right: 40px;
        }

        .kop-text h3,
        .kop-text h2,
        .kop-text p {
            margin: 0;
            padding: 0;
        }

        .kop-kabupaten {
            font-size: 14pt;
            font-weight: bold;
            letter-spacing: 0.5px;
        }

        .kop-kecamatan {
            font-size: 13pt;
            font-weight: bold;
        }

        .kop-desa {
            font-size: 15pt;
            font-weight: bold;
            letter-spacing: 1px;
        }

        .kop-alamat {
            font-size: 10pt;
            font-style: italic;
            margin-top: 2px;
        }

        .garis-kop-tebal {
            border: 0;
            border-top: 3px solid #000000;
            margin: 6px 0 2px 0;
        }

        .garis-kop-tipis {
            border: 0;
            border-top: 1px solid #000000;
            margin: 0 0 18px 0;
        }

        /* Judul & Nomor Surat */
        .judul-surat {
            text-align: center;
            margin-bottom: 20px;
        }

        .judul-surat h4 {
            margin: 0;
            font-size: 12pt;
            font-weight: bold;
            text-decoration: underline;
            letter-spacing: 0.5px;
        }

        .judul-surat p {
            margin: 2px 0 0 0;
            font-size: 12pt;
        }

        /* Paragraf Isi */
        .paragraf {
            text-align: justify;
            text-indent: 35px;
            margin: 0 0 12px 0;
        }

        /* Tabel Biodata Warga */
        .biodata-table {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0 14px 35px;
        }

        .biodata-table td {
            padding: 3px 0;
            vertical-align: top;
        }

        .col-label {
            width: 155px;
        }

        .col-sep {
            width: 15px;
            text-align: center;
        }

        .col-val {
            width: auto;
        }

        /* Tabel Keterangan Usaha (bernomor) */
        .col-no {
            width: 25px;
        }

        .col-label-usaha {
            width: 130px;
        }

        /* Blok Tanda Tangan */
        .ttd-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 25px;
        }

        .ttd-kiri {
            width: 52%;
            vertical-align: bottom;
            padding-bottom: 4px;
        }

        .qr-caption {
            font-size: 8.5pt;
            font-style: italic;
            color: #333333;
            margin: 4px 0 0 0;
        }

        .ttd-kanan {
            width: 48%;
            text-align: center;
            vertical-align: top;
        }

        .ttd-kanan p {
            margin: 0;
            line-height: 1.35;
        }

        .ruang-ttd {
            height: 72px;
            margin: 4px 0 2px 0;
            text-align: center;
        }

        .ruang-ttd img {
            max-height: 68px;
            max-width: 180px;
            width: auto;
            height: auto;
        }

        .nama-pejabat {
            display: inline-block;
            min-width: 210px;
            font-weight: bold;
            border-bottom: 1.5px solid #000000;
            padding-bottom: 2px;
        }

        .nip-pejabat {
            margin-top: 2px;
            font-size: 12pt;
        }
    </style>
</head>

<body>

    <!-- KOP SURAT -->
    <table class="kop-table">
        <tr>
            <td class="kop-logo">
                <img src="{{ asset('img/logo-polman.png') }}" alt="Logo Kabupaten">
            </td>
            <td class="kop-text">
                <h3 class="kop-kabupaten">PEMERINTAH KABUPATEN POLEWALI MANDAR</h3>
                <h3 class="kop-kecamatan">KECAMATAN MAPILLI</h3>
                <h2 class="kop-desa">DESA BONNE - BONNE</h2>
                <p class="kop-alamat">Jl. Dewi Sartika No. 42 Desa Bonne Bonne KP: 91353</p>
            </td>
        </tr>
    </table>
    <hr class="garis-kop-tebal">
    <hr class="garis-kop-tipis">

    <!-- JUDUL SURAT -->
    <div class="judul-surat">
        <h4>SURAT KETERANGAN USAHA</h4>
        <p>Nomor: {{ $data->nomor_surat ?? '510/31/DBB/VIII/2026' }}</p>
    </div>

    <!-- PARAGRAF PEMBUKA -->
    <p class="paragraf">
        Yang bertanda tangan dibawah ini, Kepala Desa Bonne-Bonne Kecamatan Mapilli Kabupaten Polewali Mandar
        menerangkan bahwa:
    </p>

    <!-- BIODATA WARGA -->
    <table class="biodata-table">
        <tr>
            <td class="col-label">Nama Lengkap</td>
            <td class="col-sep">:</td>
            <td class="col-val"><strong>{{ $data->penduduk->nama_lengkap }}</strong></td>
        </tr>
        <tr>
            <td class="col-label">Tempat/Tgl Lahir</td>
            <td class="col-sep">:</td>
            <td class="col-val">
                {{ $data->penduduk->tempat_lahir }},
                {{ \Carbon\Carbon::parse($data->penduduk->tanggal_lahir)->locale('id')->translatedFormat('d F Y') }}
            </td>
        </tr>
        <tr>
            <td class="col-label">Jenis Kelamin</td>
            <td class="col-sep">:</td>
            <td class="col-val">{{ $data->penduduk->jenis_kelamin === 'L' ? 'Laki-Laki' : 'Perempuan' }}</td>
        </tr>
        <tr>
            <td class="col-label">Agama</td>
            <td class="col-sep">:</td>
            <td class="col-val">{{ $data->penduduk->agama }}</td>
        </tr>
        <tr>
            <td class="col-label">Pekerjaan</td>
            <td class="col-sep">:</td>
            <td class="col-val">{{ $data->penduduk->pekerjaan }}</td>
        </tr>
        <tr>
            <td class="col-label">Alamat</td>
            <td class="col-sep">:</td>
            <td class="col-val">{{ $data->penduduk->alamat }}</td>
        </tr>
    </table>

    <!-- PARAGRAF KETERANGAN USAHA -->
    <p class="paragraf">
        Orang tersebut diatas benar-benar mempunyai usaha:
    </p>

    <!-- DATA USAHA -->
    <table class="biodata-table">
        <tr>
            <td class="col-no">1.</td>
            <td class="col-label-usaha">Jenis Usaha</td>
            <td class="col-sep">:</td>
            <td class="col-val">{{ $data->form_data_json['nama_usaha'] ?? '-' }}</td>
        </tr>
        <tr>
            <td class="col-no">2.</td>
            <td class="col-label-usaha">Mulai Usaha</td>
            <td class="col-sep">:</td>
            <td class="col-val">{{ $data->form_data_json['mulai_usaha'] ?? '-' }} Sampai Sekarang</td>
        </tr>
        <tr>
            <td class="col-no">3.</td>
            <td class="col-label-usaha">Alamat Usaha</td>
            <td class="col-sep">:</td>
            <td class="col-val">{{ $data->form_data_json['alamat_usaha'] ?? 'Desa Bonne-Bonne Kecamatan Mapilli' }}</td>
        </tr>
    </table>

    <!-- PARAGRAF PENUTUP -->
    <p class="paragraf">
        Demikian Surat Keterangan ini dibuat dan diberikan kepada yang bersangkutan untuk digunakan sebagaimana
        perlunya.
    </p>

    <!-- TANDA TANGAN PEJABAT -->
    <table class="ttd-table">
        <tr>
            <td class="ttd-kiri">
                @if (!empty($data->qr_code_token))
                    @php
                        $urlVerifikasi = url('/verifikasi-surat/' . $data->qr_code_token);
                        $qrCode = base64_encode(
                            \SimpleSoftwareIO\QrCode\Facades\QrCode::format('svg')
                                ->size(90)
                                ->margin(1)
                                ->generate($urlVerifikasi)
                        );
                    @endphp
                    <img src="data:image/svg+xml;base64,{{ $qrCode }}" alt="QR Tanda Tangan">
                    <p class="qr-caption">Pindai QR Code untuk verifikasi keaslian dokumen.</p>
                @endif
            </td>

            <td class="ttd-kanan">
                <p>
                    Bonne - Bonne,
                    {{ ($data->signed_at ? \Carbon\Carbon::parse($data->signed_at) : now())->locale('id')->translatedFormat('d F Y') }}
                </p>

                @if ($data->jenis_pengesahan === 'Atas_Nama')
                    <p>a.n. Kepala Desa Bonne-Bonne</p>
                    <p>{{ $data->signer_title ?? 'Sekretaris Desa' }},</p>
                @elseif ($data->jenis_pengesahan === 'Plt')
                    <p>Plt. Kepala Desa Bonne-Bonne,</p>
                @elseif ($data->jenis_pengesahan === 'Plh')
                    <p>Plh. Kepala Desa Bonne-Bonne,</p>
                @else
                    <p>Kepala Desa Bonne-Bonne,</p>
                @endif

                <div class="ruang-ttd">
                    @if (!empty($data->signature_image_path))
                        <img src="{{ public_path('storage/' . $data->signature_image_path) }}" alt="Tanda Tangan">
                    @endif
                </div>

                @if (($status ?? '') !== 'PARAF')
                    <div>
                        <span class="nama-pejabat">
                            {{ $data?->penanda_tangan?->nama_operator ?? 'Nama Yang Bertanda Tangan' }}
                        </span>
                    </div>
                    @if (!empty($data?->penanda_tangan?->nip_nipd))
                        <div class="nip-pejabat">
                            NIP. {{ $data->penanda_tangan->nip_nipd }}
                        </div>
                    @endif
                @else
                    <div>
                        <span class="nama-pejabat">Nama Yang Bertanda Tangan</span>
                    </div>
                @endif
            </td>
        </tr>
    </table>

</body>

</html>