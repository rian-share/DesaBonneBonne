<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <title>Surat Keterangan Pindah</title>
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

        /* Kotak Centang (Checkbox) */
        .kotak {
            display: inline-block;
            width: 13px;
            height: 13px;
            line-height: 13px;
            border: 1px solid #000000;
            text-align: center;
            font-family: 'DejaVu Sans', sans-serif;
            font-size: 9pt;
            vertical-align: middle;
            margin: 0 4px 0 2px;
        }

        .opsi {
            display: inline-block;
            margin-right: 14px;
        }

        .col-no {
            width: 25px;
        }

        /* Sub-tabel Tujuan Pindah */
        .tujuan-table {
            border-collapse: collapse;
        }

        .tujuan-table td {
            padding: 1px 0;
            vertical-align: top;
        }

        .tujuan-label {
            width: 125px;
        }

        /* Tabel Pengikut */
        .pengikut-table {
            width: 100%;
            border-collapse: collapse;
            margin: 6px 0 16px 0;
            font-size: 10.5pt;
        }

        .pengikut-table th,
        .pengikut-table td {
            border: 1px solid #000000;
            padding: 3px 5px;
            vertical-align: top;
            text-align: left;
        }

        .pengikut-table th {
            font-weight: bold;
        }

        .pengikut-table .kosong td {
            height: 18px;
        }
    </style>
</head>

<body>

    <!-- KOP SURAT -->
    <table class="kop-table">
        <tr>
            <td class="kop-logo">
                <img src="{{ public_path('img/logo-polman.png') }}" alt="Logo Kabupaten">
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
        <h4>SURAT KETERANGAN PINDAH</h4>
        <p>Nomor: {{ $data->nomor_surat ?? '470-2/22/DBB/VII/2026' }}</p>
    </div>

    @php
        $p = $data->penduduk;

        // Helper kotak centang
        $box = fn(bool $cek) => '<span class="kotak">' . ($cek ? '&#10003;' : '&nbsp;') . '</span>';

        // Kewarganegaraan
        $wn = strtoupper(trim($p->kewarganegaraan ?? 'WNI'));
        $isWni = in_array($wn, ['WNI', 'INDONESIA', '']);

        // Agama
        $agama = strtoupper(trim($p->agama ?? ''));
        $agamaUtama = ['ISLAM', 'KRISTEN', 'HINDU', 'BUDHA'];
        if ($agama === 'BUDDHA') {
            $agama = 'BUDHA';
        }

        // Status Perkawinan
        $status = strtoupper(trim($p->status_perkawinan ?? ''));
        $isBelumKawin = str_contains($status, 'BELUM');
        $isCerai = str_contains($status, 'CERAI') || str_contains($status, 'JANDA') || str_contains($status, 'DUDA');
        $isKawin = !$isBelumKawin && !$isCerai && str_contains($status, 'KAWIN');

        // Pendidikan
        $pend = strtoupper($data->form_data_json['pendidikan_terakhir'] ?? '');
        $pendTidakTamat = str_contains($pend, 'BELUM TAMAT') || str_contains($pend, 'TIDAK TAMAT');
        $pendBelumSekolah = !$pendTidakTamat && (str_contains($pend, 'BELUM SEKOLAH') || str_contains($pend, 'TIDAK / BELUM') || str_contains($pend, 'TIDAK/BELUM'));
        $pendSd = !$pendTidakTamat && str_contains($pend, 'SD');
        $pendSltp = str_contains($pend, 'SLTP') || str_contains($pend, 'SMP');
        $pendSlta = str_contains($pend, 'SLTA') || str_contains($pend, 'SMA') || str_contains($pend, 'SMK');
        $pendPt = str_contains($pend, 'DIPLOMA') || str_contains($pend, 'AKADEMI') || str_contains($pend, 'STRATA') || str_contains($pend, 'UNIVERSITAS');

        // ikut_pindah hanya berisi nik & pendidikan_terakhir, sisa data diambil dari tabel penduduks via nik
        $pengikut = collect($data->form_data_json['ikut_pindah'] ?? [])->values();
        $pendudukPengikut = \App\Models\Penduduk::whereIn('nik', $pengikut->pluck('nik')->filter())
            ->get()
            ->keyBy('nik');
    @endphp

    <!-- DATA PEMOHON PINDAH -->
    <table class="biodata-table" style="margin-left: 0;">
        <tr>
            <td class="col-no">1.</td>
            <td class="col-label">Nama Lengkap</td>
            <td class="col-sep">:</td>
            <td class="col-val"><strong>{{ $p->nama_lengkap }}</strong></td>
        </tr>
        <tr>
            <td class="col-no">2.</td>
            <td class="col-label">Jenis Kelamin</td>
            <td class="col-sep">:</td>
            <td class="col-val">
                <span class="opsi">{!! $box($p->jenis_kelamin === 'L') !!}Laki-Laki</span>
                <span class="opsi">{!! $box($p->jenis_kelamin === 'P') !!}Perempuan</span>
            </td>
        </tr>
        <tr>
            <td class="col-no">3.</td>
            <td class="col-label">Dilahirkan di</td>
            <td class="col-sep">:</td>
            <td class="col-val">
                {{ $p->tempat_lahir }},
                {{ \Carbon\Carbon::parse($p->tanggal_lahir)->locale('id')->translatedFormat('d F Y') }}
            </td>
        </tr>
        <tr>
            <td class="col-no">4.</td>
            <td class="col-label">Kewarganegaraan</td>
            <td class="col-sep">:</td>
            <td class="col-val">
                <span class="opsi">{!! $box($isWni) !!}WNI</span>
                <span class="opsi">{!! $box(!$isWni) !!}Orang Asing (Jelaskan)
                    {{ !$isWni ? $p->kewarganegaraan : '..........................' }}</span>
            </td>
        </tr>
        <tr>
            <td class="col-no">5.</td>
            <td class="col-label">Agama</td>
            <td class="col-sep">:</td>
            <td class="col-val">
                <span class="opsi">{!! $box($agama === 'ISLAM') !!}Islam</span>
                <span class="opsi">{!! $box($agama === 'KRISTEN') !!}Kristen</span>
                <span class="opsi">{!! $box($agama === 'HINDU') !!}Hindu</span>
                <span class="opsi">{!! $box($agama === 'BUDHA') !!}Budha</span>
                <span class="opsi">{!! $box($agama !== '' && !in_array($agama, $agamaUtama)) !!}Lain-lain</span>
            </td>
        </tr>
        <tr>
            <td class="col-no">6.</td>
            <td class="col-label">Status Perkawinan</td>
            <td class="col-sep">:</td>
            <td class="col-val">
                <span class="opsi">{!! $box($isBelumKawin) !!}Belum Kawin</span>
                <span class="opsi">{!! $box($isKawin) !!}Kawin</span>
                <span class="opsi">{!! $box($isCerai) !!}Janda / Duda</span>
            </td>
        </tr>
        <tr>
            <td class="col-no">7.</td>
            <td class="col-label">Pekerjaan</td>
            <td class="col-sep">:</td>
            <td class="col-val">{{ $p->pekerjaan }}</td>
        </tr>
        <tr>
            <td class="col-no">8.</td>
            <td class="col-label">Pendidikan</td>
            <td class="col-sep">:</td>
            <td class="col-val">
                <span class="opsi">{!! $box($pendSd) !!}Tamat SD</span>
                <span class="opsi">{!! $box($pendSltp) !!}SLTP</span>
                <span class="opsi">{!! $box($pendSlta) !!}SLTA</span>
                <span class="opsi">{!! $box($pendPt) !!}Akademi/Universitas</span><br>
                <span class="opsi">{!! $box($pendBelumSekolah) !!}Belum/Tidak Sekolah</span>
                <span class="opsi">{!! $box($pendTidakTamat) !!}Tidak Tamat</span>
            </td>
        </tr>
        <tr>
            <td class="col-no">9.</td>
            <td class="col-label">Alamat Asal</td>
            <td class="col-sep">:</td>
            <td class="col-val">Dusun {{ $p->dusun }} Desa Bonne-Bonne Kec. Mapilli</td>
        </tr>
        <tr>
            <td class="col-no">10.</td>
            <td class="col-label">No. NIK</td>
            <td class="col-sep">:</td>
            <td class="col-val">{{ $p->nik }}</td>
        </tr>
        <tr>
            <td class="col-no">11.</td>
            <td class="col-label">Pindah Ke</td>
            <td class="col-sep">:</td>
            <td class="col-val">
                <table class="tujuan-table">
                    <tr>
                        <td class="tujuan-label">Kel/Desa</td>
                        <td class="col-sep">:</td>
                        <td>{{ $data->form_data_json['pindah_desa'] ?? '-' }}</td>
                    </tr>
                    <tr>
                        <td class="tujuan-label">Kecamatan</td>
                        <td class="col-sep">:</td>
                        <td>{{ $data->form_data_json['pindah_kecamatan'] ?? '-' }}</td>
                    </tr>
                    <tr>
                        <td class="tujuan-label">Kabupaten/Kota</td>
                        <td class="col-sep">:</td>
                        <td>{{ $data->form_data_json['pindah_kabupaten'] ?? '-' }}</td>
                    </tr>
                    <tr>
                        <td class="tujuan-label">Provinsi</td>
                        <td class="col-sep">:</td>
                        <td>{{ $data->form_data_json['pindah_provinsi'] ?? '-' }}</td>
                    </tr>
                    <tr>
                        <td class="tujuan-label">Pada Tanggal</td>
                        <td class="col-sep">:</td>
                        <td>
                            {{ !empty($data->form_data_json['tanggal_pindah']) ? \Carbon\Carbon::parse($data->form_data_json['tanggal_pindah'])->locale('id')->translatedFormat('d F Y') : '-' }}
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
        <tr>
            <td class="col-no">12.</td>
            <td class="col-label">Alasan Pindah</td>
            <td class="col-sep">:</td>
            <td class="col-val">{{ $data->form_data_json['alasan_pindah'] ?? '-' }}</td>
        </tr>
        <tr>
            <td class="col-no">13.</td>
            <td class="col-label">Pengikut</td>
            <td class="col-sep">:</td>
            <td class="col-val">{{ $pengikut->isEmpty() ? '-' : $pengikut->count() . ' Orang' }}</td>
        </tr>
    </table>

    <!-- TABEL PENGIKUT -->
    <table class="pengikut-table">
        <thead>
            <tr>
                <th style="width: 28px;">No.</th>
                <th>Nama</th>
                <th style="width: 30px;">J/K</th>
                <th>Tempat Tgl Lahir</th>
                <th>Status Perkawinan</th>
                <th>Pendidikan</th>
                <th>No. KTP</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($pengikut as $i => $ikut)
                @php $pdd = $pendudukPengikut->get(data_get($ikut, 'nik')); @endphp
                <tr>
                    <td>{{ $i + 1 }}</td>
                    <td>{{ $pdd?->nama_lengkap }}</td>
                    <td>{{ $pdd?->jenis_kelamin }}</td>
                    <td>
                        {{ $pdd?->tempat_lahir }},
                        {{ $pdd?->tanggal_lahir ? \Carbon\Carbon::parse($pdd->tanggal_lahir)->format('d-m-Y') : '' }}
                    </td>
                    <td>{{ $pdd?->status_pernikahan }}</td>
                    <td>{{ data_get($ikut, 'pendidikan_terakhir') }}</td>
                    <td>{{ data_get($ikut, 'nik') }}</td>
                </tr>
            @empty
                <tr class="kosong">
                    <td>&nbsp;</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <!-- PARAGRAF PENUTUP -->
    <p class="paragraf">
        Demikian surat keterangan ini dibuat untuk dapat dipergunakan sebagaimana mestinya.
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