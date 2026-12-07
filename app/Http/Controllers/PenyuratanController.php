<?php

namespace App\Http\Controllers;

use App\Models\JenisSurat;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Str;
use App\Models\Penduduk;
use App\Models\PengajuanSurat;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Models\User;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Gate;
use App\Notifications\sendEmailToMasyarakat;
use App\Notifications\notifKasiPelayanan;
use App\Notifications\notificationSekdes;
use App\Notifications\notificationKades;

class PenyuratanController extends Controller
{
    public function showManagementPenyuratan()
    {
        return Inertia::render('admin/Layanan/managementPenyuratan', [
            'data_pengajuan' => Inertia::defer(
                fn() => PengajuanSurat::query()
                    ->with(['penduduk', 'jenis_surat', 'paraf_user', 'pemohon'])
                    ->get()
            ),
            'wa_sekdes' => Inertia::defer(
                fn() => User::query()
                    ->where('role', 'sekdes')
                    ->where('is_active', 1)
                    ->first()
            ),
            'wa_kades' => Inertia::defer(
                fn() => User::query()
                    ->where('role', 'kades')
                    ->where('is_active', 1)
                    ->first()
            ),
            'can' => [
                'verify' => Gate::allows('verify'),
                'paraf' => Gate::allows('paraf'),
                'tanda_tangan' => Gate::allows('tanda_tangan')
            ],
            'jenis_surat' => JenisSurat::all()
        ]);
    }

    public function addPermintaanSurat(Request $request)
    {
        // dd($request->all());
        $validated = $request->validate([
            'jenis_surat_id' => ['required', 'integer', 'exists:jenis_surat,id'],
            'nomor_surat_id' => ['required', 'exists:jenis_surat,kode_surat'],
            'hubungan_pemohon' => [
                'required',
                Rule::in([
                    'Diri_Sendiri',
                    'Anak',
                    'Orang_Tua',
                    'Pasangan',
                    'Anggota_Keluarga',
                    'Kuasa',
                ]),
            ],
            'nik_warga' => ['required', 'digits:16'],
            'nik_perwakilan' => [
                'nullable',
                'required_unless:hubungan_pemohon,Diri_Sendiri',
                'digits:16',
                'different:nik_warga',
            ],
            'email' => ['required', 'email', 'max:191'],
            'no_hp' => ['nullable', 'string', 'max:20'],
            'metode_pengambilan' => [
                'required',
                Rule::in(['Softfile_Email', 'Cetak_Di_Kantor']),
            ],
            'form_data_json' => ['nullable', 'array'],
            'dokumen_syarat_json' => ['required', 'array', 'min:1'],
            'dokumen_syarat_json.*' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:5120'],
        ], [
            'nik_warga.digits' => 'NIK warga harus terdiri dari 16 digit angka.',
            'nik_perwakilan.required_unless' => 'NIK perwakilan wajib diisi jika bukan diajukan oleh diri sendiri.',
            'nik_perwakilan.different' => 'NIK perwakilan tidak boleh sama dengan NIK warga subjek surat.',
            'dokumen_syarat_json.required' => 'Minimal 1 dokumen persyaratan wajib diunggah.',
        ]);

        try {
            $jenis_surat = JenisSurat::query()
                ->where('id', $validated['jenis_surat_id'])
                ->value('nama_surat');
            switch ($jenis_surat) {
                case 'Surat Keterangan Penghasilan':
                    $nikAyah = Penduduk::query()
                        ->where('nik', $request->form_data_json['nik_ayah'])
                        ->exists();
                    $nikIbu = Penduduk::query()
                        ->where('nik', $request->form_data_json['nik_ibu'])
                        ->exists();
                    if (!$nikAyah || !$nikIbu) throw new Exception('Nik Orang Tua Wali Ibu Atau Ayah Tidak Terdaftar Sebagai Penduduk DiDesa Bonne-Bonne');
                    break;
                case 'Surat Keterangan Pindah':
                    foreach ($request->form_data_json['ikut_pindah'] as $key => $data) {
                        $isTerdaftar = Penduduk::query()
                            ->where('nik', $data['nik'])
                            ->exists();
                        if (!$isTerdaftar) throw new Exception("NIK atau data warga pada $key tidak ditemukan. Pastikan yang bersangkutan sudah terdaftar di data kependudukan desa sebelum diajukan pindah.");
                    }
                    break;
                case 'Surat Keterangan Domisili':
                    $isDusun = Penduduk::query()
                        ->where('nik', $request->nik_warga)
                        ->where('dusun', $request->form_data_json['dusun_domisili'])
                        ->exists();
                    $dusun = $request->form_data_json['dusun_domisili'];
                    if (!$isDusun) throw new Exception("Anda Tidak Terdaftar Sebagai Masyarakat DiDusun $dusun");
                    break;
            }
            $nomor_pengajuan = 'REG-' . now()->format('Ymd') . '-' . strtoupper(Str::random(4));
            $penduduk = Penduduk::query()
                ->where('nik', $validated['nik_warga'])
                ->first();
            if (!$penduduk) throw new Exception('Nik Yang Anda Masukkan Tidak Terdaftar Di Database Penduduk Desa Bonne-Bonne');
            $penduduk_perwakilan = Penduduk::query()
                ->where('nik', $validated['nik_perwakilan'])
                ->first();
            // perwakilan bukan warga terdaftar: simpan NIK-nya di form_data_json karena pemohon_penduduk_id akan null
            if ($validated['hubungan_pemohon'] !== 'Diri_Sendiri' && !$penduduk_perwakilan && !empty($validated['nik_perwakilan'])) {
                $validated['form_data_json'] = [
                    ...($validated['form_data_json'] ?? []),
                    'nik_perwakilan' => $validated['nik_perwakilan'],
                ];
            }
            $data_persyaratan = [];
            foreach ($request->file('dokumen_syarat_json') as $data) {
                $path = $data->store('syarat_dokumen', 'public');
                $data_persyaratan[] = $path;
            }
            $sukses = PengajuanSurat::query()
                ->create([
                    ...$validated,
                    'penduduk_id' => $penduduk->id,
                    'pemohon_penduduk_id' => $penduduk_perwakilan?->id,
                    'nomor_pengajuan' => $nomor_pengajuan,
                    'dokumen_syarat_json' => $data_persyaratan,
                ]);
            $sukses->load('penduduk', 'jenis_surat');
            $pelayanan = User::query()->where('role', 'kasi_pelayanan')
                ->where('is_active', 1)
                ->get();
            for ($i = 0; $i < $pelayanan->count(); $i++) {
                $pelayanan[$i]->notify(new notifKasiPelayanan($sukses));
            }
            return back()->with(
                'flash',
                [
                    'status' => true,
                    'message' => 'Anda Berhasil Melakukan Pengajuan Surat',
                    'penjelasan_pengajuan' => $sukses
                ]
            );
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }
    public function verifikasi_pengajuan(Request $r)
    {
        $r->validate([
            'id' => ['required'],
            'kirim_wa_sekdes' => ['required', 'boolean'],
        ]);
        try {
            $data = PengajuanSurat::query()
                ->with(['jenis_surat', 'penduduk'])
                ->where('id', $r->id)
                ->first();
            $no_wa = null;
            if ($r->kirim_wa_sekdes) {
                $no_wa = User::query()
                    ->where('role', 'sekdes')
                    ->where('is_active', 1)
                    ->value('no_hp');
                if (!$no_wa) throw new Exception('Anda Gagal Melakukan Verifikasi Dan Permintaan Paraf Karena NoWA Dari Sekdes Tidak Di Temukan!');
            }
            $status = $data->update([
                'status' => 'Diverifikasi_Pelayanan',
                'verified_by_pelayanan' => Auth::id(),
                'verified_at_pelayanan' => now()
            ]);
            if (!$status) throw new Exception("Anda Gagal Melakukan Verifikasi Pengajuan, Dengan Nomor Reg: $data->nomor_pengajuan");
            User::query()->where('role', 'sekdes')
                ->where('is_active', 1)
                ->first()
                ->notify(new notificationSekdes($data));
            if (!$no_wa) {
                return back()->with('flash', [
                    'status' => true,
                    'message' => "Anda Berhasil Melakukan Verifikasi Pengajuan, Dengan Nomor Reg: $data->nomor_pengajuan",
                    'send_wa' => [
                        'status' => false,
                    ]
                ]);
            }
            return back()->with('flash', [
                'status' => true,
                'message' => "Anda Berhasil Melakukan Verifikasi Pengajuan, Dengan Nomor Reg: $data->nomor_pengajuan",
                'send_wa' => [
                    'status' => true,
                    'data' => [
                        'nomor_pengajuan' => $data->nomor_pengajuan,
                        'nama_surat' => $data->jenis_surat->nama_surat,
                        'nama_lengkap' => $data->penduduk->nama_lengkap,
                        'nik' => $data->penduduk->nik,
                        'no_wa' => $this->parseNomorWa($no_wa),
                        'target' => 'sekdes',
                    ],
                ]
            ]);
        } catch (Exception $e) {
            return back()->with('flash', [
                'status' => false,
                'message' => $e->getMessage(),
                'send_wa' => [
                    'status' => false
                ]
            ]);
        }
    }

    private function parseNomorWa(?string $input)
    {
        if (!$input) {
            return null;
        }

        $digits = preg_replace('/\D/', '', $input);
        $parsed = preg_replace('/^(?:620|62|0)?/', '62', $digits);

        return preg_match('/^628[1-9][0-9]{7,11}$/', $parsed) ? $parsed : null;
    }

    public function loadPdf(Request $r)
    {
        $data = PengajuanSurat::query()
            ->with(['penduduk', 'jenis_surat', 'penanda_tangan'])
            ->where('id', $r->id)
            ->first();
        $status = $r->status;
        $pdf = Pdf::loadView($data->jenis_surat->template_file, compact('data', 'status'));
        $pdf->setPaper('A4', 'portrait');
        return $pdf->stream($data->jenis_surat->kode_surat . '.pdf');
    }

    public function Paraf(Request $r)
    {
        $r->validate([
            'id' => 'required',
            'user' => 'required'
        ]);
        try {
            $data = PengajuanSurat::query()
                ->with('jenis_surat')
                ->where('id', $r->id)
                ->first();
            $nomor_surat = $this->generateNomorSurat($data->jenis_surat->kode_surat);
            $status = $data->update([
                'status' => 'Diparaf',
                'paraf_by_user_id' => $r->user,
                'paraf_at' => now(),
                'nomor_surat' => $nomor_surat
            ]);
            if (!$status) throw new Exception('Anda Gagal Melakukan Paraf Untuk Dokumen Ini, Silahkan Coba Lagi!');
            User::query()
                ->where('role', 'kades')
                ->where('is_active', 1)
                ->first()
                ->notify(new notificationKades($data));
            return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Melakukan Paraf, Untuk Dokumen Ini!']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    private function generateNomorSurat(String $kodeKlasifikasi)
    {
        $tahun = now()->year;
        $bulanRomawi = $this->getBulanRomawi(now()->month);
        $kodeDesa = 'DBB';
        $jumlahSuratTahunIni = PengajuanSurat::whereYear('paraf_at', $tahun)
            ->whereNotNull('nomor_surat')
            ->lockForUpdate()
            ->count();

        $nomorUrut = str_pad($jumlahSuratTahunIni + 1, 3, '0', STR_PAD_LEFT);

        return "{$kodeKlasifikasi}/{$nomorUrut}/{$kodeDesa}/{$bulanRomawi}/{$tahun}";
    }

    private function getBulanRomawi(int $bulan)
    {
        return match ($bulan) {
            1  => 'I',
            2  => 'II',
            3  => 'III',
            4  => 'IV',
            5  => 'V',
            6  => 'VI',
            7  => 'VII',
            8  => 'VIII',
            9  => 'IX',
            10 => 'X',
            11 => 'XI',
            12 => 'XII',
        };
    }

    public function ttdDelegasi(Request $r, PengajuanSurat $pengajuanSurat)
    {
        $validated = $r->validate([
            'opsi_pengesahan'  => ['required', Rule::in(['Atas_Nama', 'Plt', 'Plh'])],
            'id_penandatangan' => ['required', 'exists:users,id'],
            'jabatan' => ['required'],
            'alasan_delegasi'   => [
                'required',
                'string',
                'max:255',
            ],
            'tanda_tangan' => ['required']
        ], [
            'opsi_pengesahan.required'        => 'Jenis pengesahan wajib dipilih.',
            'opsi_pengesahan.in'              => 'Jenis pengesahan tidak valid.',
            'jabatan.required' => 'Jabatan Wajib Di Inputkan',
            'tanda_tangan.required' => 'Tanda Tangan Wajib Di Inputkan',
            'id_penandatangan.exists'        => 'Akun anda tidak terdaftar di database',
            'alasan_delegasi.required' => 'Alasan delegasi wajib diisi untuk pengesahan Atas Nama, Plt, atau Plh.',
            'alasan_delegasi.max'             => 'Alasan delegasi maksimal 255 karakter.',
        ]);

        try {
            $kades_aktif = User::query()->where('is_active', 1)->where('role', 'kades')->latest()->first()?->id;
            if (!$kades_aktif) throw new Exception('Belum Ada Akun Kepala Desa, Buat Terlebih Dahulu Agar Delegasi Tanda Tangan Bisa Dilakukan');
            $status = $pengajuanSurat->update([
                'jenis_pengesahan' => $validated['opsi_pengesahan'],
                'delegated_from_user_id' => $kades_aktif,
                'signed_by_user_id' => $validated['id_penandatangan'],
                'alasan_delegasi' => $validated['alasan_delegasi'],
                'signer_title' => $validated['jabatan'],
                'signature_image_path' => $validated['tanda_tangan'],
                'signed_at' => now(),
                'status' => 'Disetujui',
                'qr_code_token'   => Str::random(32),
            ]);
            if (!$status) throw new Exception('Anda Gagal Melakukan TTD Otomatis Pada Documen Ini!, Silahkan Coba Lagi');
            return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Melakukan TTD Otomatis Pada Documen Ini!']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function ttdKades(PengajuanSurat $pengajuanSurat)
    {
        try {
            // data penanda tangan diambil dari sesi login, bukan dari request
            $kades = Auth::user();
            if (!$kades || $kades->role !== 'kades') throw new Exception('Hanya Kepala Desa yang dapat menandatangani surat ini.');
            if (!$kades->tanda_tangan_path) throw new Exception('Anda belum memiliki tanda tangan digital, silahkan buat terlebih dahulu.');

            // update bersyarat: hanya berhasil jika status masih Diparaf, mencegah TTD ganda / bersamaan
            $berhasil = PengajuanSurat::query()
                ->where('id', $pengajuanSurat->id)
                ->where('status', 'Diparaf')
                ->update([
                    'status' => 'Disetujui',
                    'jenis_pengesahan' => 'Langsung',
                    'signed_by_user_id' => $kades->id,
                    'signature_image_path' => $kades->tanda_tangan_path,
                    'signed_at' => now(),
                    'qr_code_token' => Str::random(32),
                ]);
            if (!$berhasil) throw new Exception('Surat ini sudah ditandatangani atau belum diparaf, silahkan muat ulang halaman.');
            return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Menandatangani Surat Ini!']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function sendSuratToEmail(PengajuanSurat $pengaju)
    {
        try {
            $pengaju->loadMissing(['penduduk', 'jenis_surat']);
            $pengaju->notify(new sendEmailToMasyarakat());
            $pengaju->update([
                'email_sent_at' => now(),
            ]);
        } catch (Exception $e) {
            return back()->withErrors(['emailFailed' => 'Anda Gagal Mengirim Email Karena Masalah: ' . $e->getMessage()]);
        }
    }

    public function tolakPengajuan(Request $r)
    {
        $r->validate([
            'alasan_penolakan' => 'required',
        ], [
            'alasan_penolakan.required' => 'Anda Harus Memberikan Alasan Ketik Melakukan Penolakan'
        ]);
        if (!$r->user_id || !$r->id_surat) {
            abort(404);
        }
        try {
            $data = PengajuanSurat::query()
                ->where('id', $r->id_surat)
                ->first();
            $status = $data->update([
                'alasan_penolakan' => $r->alasan_penolakan,
                'rejected_by' => $r->user_id,
                'rejected_at' => now(),
                'status' => 'Ditolak'
            ]);
            if (!$status) throw new Exception('Anda Melakukan Penolakan Pada Pengajuan Ini, Silahkan Coba Lagi!');
            return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Melakukan Penolakan Pada Pengajuan Ini!']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function cekStatusPengajuan(Request $r)
    {
        $validated = $r->validate([
            'nomor_pengajuan' => 'required'
        ]);
        try {
            $data = PengajuanSurat::query()->where('nomor_pengajuan', $validated['nomor_pengajuan'])->first();
            if (!$data) throw new Exception("Nomor Pengajuan '$r->nomor_pengajuan' Yang Anda Masukkan Tersebut Tidak DiTemukan");
            $data->load(['penduduk', 'jenis_surat', 'pemohon']);
            return back()->with(
                'flash',
                [
                    'status' => true,
                    'message' => 'Data Pengajuan Ditemukan',
                    'data_pengajuan' => $data
                ]
            );
        } catch (Exception $e) {
            return back()->with(
                'flash',
                [
                    'status' => false,
                    'message' => $e->getMessage()
                ]
            );
        }
    }
}
