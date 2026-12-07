<?php

namespace App\Http\Controllers;

use App\Models\Pengaduan;
use App\Models\Penduduk;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Notifications\notifStatusPengaduan;
use Illuminate\Support\Facades\Notification;
use Throwable;
use function Illuminate\Support\defer;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class PengaduanController extends Controller
{
    // harus sama dengan value KATEGORI_PENGADUAN di resources/js/features/pengaduan/utils/objek_helper_pengaduan.js
    private const KATEGORI = [
        'Infrastruktur & Jalan' => true,
        'Kebersihan & Lingkungan' => true,
        'Keamanan & Ketertiban' => true,
        'Fasilitas Umum & Sosial' => true,
        'Pelayanan Administrasi' => false,
        'Bantuan Sosial' => false,
        'Keuangan & Transparansi Desa' => false,
        'Saran, Kritik & Lainnya' => false,
    ];

    public function showManagementPengaduan()
    {
        return Inertia::render('admin/Layanan/managementPengaduan', [
            'data_pengaduan' => Inertia::defer(
                fn() => Pengaduan::query()
                    ->with(['admin:id,nama_operator', 'penduduk:id,nik,nama_lengkap'])
                    ->latest()
                    ->get()
            ),
        ]);
    }

    public function tanggapiPengaduan(Request $r, Pengaduan $pengaduan)
    {
        $data = $r->validate([
            'status' => 'required|in:Menunggu,Diproses,Selesai,Ditolak',
            'tanggapan_admin' => 'required_unless:status,Menunggu|nullable|string|max:5000',
        ], [
            'status.required' => 'Status pengaduan wajib dipilih.',
            'status.in' => 'Status pengaduan tidak valid.',
            'tanggapan_admin.required_unless' => 'Tanggapan wajib diisi jika status bukan Menunggu.',
            'tanggapan_admin.max' => 'Tanggapan maksimal 5000 karakter.',
        ]);
        try {
            $statusBerubah = $pengaduan->status !== $data['status'];
            $status = $pengaduan->update($data + [
                'responded_by' => Auth::id(),
                'responded_at' => now(),
            ]);
            if (!$status) throw new Exception('Gagal Menyimpan Tanggapan');
            // tanpa queue: email dikirim setelah respons sampai ke browser, admin tidak ikut menunggu SMTP
            if ($statusBerubah && $pengaduan->email) {
                defer(fn() => $this->kirimNotifikasiEmail($pengaduan->fresh()));
            }
            return back()->with('flash', ['status' => true, 'message' => 'Berhasil Menyimpan Tanggapan']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function cekStatusPengaduan(Request $r)
    {
        $nomor = strtoupper(trim($r->validate([
            'nomor_tiket' => 'required|string|max:30',
        ], [
            'nomor_tiket.required' => 'Nomor tiket wajib diisi.',
        ])['nomor_tiket']));
        // endpoint publik: hanya kolom yang aman dilihat siapa pun yang memegang nomor tiket (tanpa identitas, lokasi, foto)
        $data = Pengaduan::query()
            ->where('nomor_tiket', $nomor)
            ->first(['nomor_tiket', 'judul', 'kategori', 'status', 'created_at', 'tanggapan_admin', 'responded_at']);
        if (!$data) {
            return back()->with('flash', ['status' => false, 'message' => "Nomor Tiket '$nomor' Yang Anda Masukkan Tidak Ditemukan"]);
        }
        return back()->with('flash', ['status' => true, 'message' => 'Data Pengaduan Ditemukan', 'data_pengaduan' => $data]);
    }

    // kirim ulang manual dari tombol di panel detail (sinkron, admin menunggu di tombol saja)
    public function kirimEmailPengaduan(Pengaduan $pengaduan)
    {
        if (!$pengaduan->email) {
            return back()->with('flash', ['status' => false, 'message' => 'Pelapor tidak mencantumkan email.']);
        }
        return $this->kirimNotifikasiEmail($pengaduan)
            ? back()->with('flash', ['status' => true, 'message' => 'Notifikasi email berhasil dikirim ke pelapor'])
            : back()->with('flash', ['status' => false, 'message' => 'Gagal mengirim email: ' . $pengaduan->email_error]);
    }

    // hasil pengiriman dicatat ke database karena saat dijalankan lewat defer() respons sudah terkirim
    private function kirimNotifikasiEmail(Pengaduan $pengaduan): bool
    {
        try {
            Notification::route('mail', $pengaduan->email)->notifyNow(new notifStatusPengaduan($pengaduan));
            $pengaduan->update([
                'email_status_terkirim' => $pengaduan->status,
                'email_sent_at' => now(),
                'email_error' => null,
            ]);
            return true;
        } catch (Throwable $e) {
            $pengaduan->update(['email_error' => Str::limit($e->getMessage(), 500)]);
            return false;
        }
    }

    public function deletePengaduan(Pengaduan $pengaduan)
    {
        try {
            $foto = $pengaduan->bukti_foto;
            $pengaduan->delete();
            if ($foto) Storage::disk('public')->delete($foto);
            return back()->with('flash', ['status' => true, 'message' => 'Berhasil Menghapus Pengaduan']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function addPengaduan(Request $r)
    {
        $data = $r->validate([
            'is_anonymous' => 'required|boolean',
            'nama_pelapor' => 'nullable|string|max:100',
            'nik' => ['nullable', 'digits:16'],
            'email' => 'nullable|email|max:100',
            'no_telp' => ['nullable', 'string', 'max:25', 'regex:/^[0-9+\-\s]+$/'],
            'kategori' => ['required', 'string', Rule::in(array_keys(self::KATEGORI))],
            'judul' => 'required|string|max:200',
            'lokasi' => 'nullable|string|max:255',
            'isi_pengaduan' => 'required|string|max:5000',
            'bukti_foto' => 'nullable|image|mimes:jpeg,png,webp|max:2000',
        ], [
            'nik.digits' => 'NIK harus terdiri dari 16 digit angka.',
            'email.email' => 'Format email tidak valid.',
            'no_telp.regex' => 'Nomor telepon hanya boleh berisi angka.',
            'kategori.required' => 'Kategori pengaduan wajib dipilih.',
            'kategori.in' => 'Kategori pengaduan tidak valid.',
            'judul.required' => 'Judul pengaduan wajib diisi.',
            'judul.max' => 'Judul pengaduan maksimal 200 karakter.',
            'isi_pengaduan.required' => 'Isi pengaduan wajib diisi.',
            'isi_pengaduan.max' => 'Isi pengaduan maksimal 5000 karakter.',
            'bukti_foto.image' => 'Bukti harus berupa gambar.',
            'bukti_foto.mimes' => 'Format foto harus JPG, PNG, atau WEBP.',
            'bukti_foto.max' => 'Ukuran foto maksimal 2 MB.',
        ]);

        // identitas pelapor anonim tidak boleh tersimpan walau sempat diketik
        if ($data['is_anonymous']) {
            $data['nama_pelapor'] = $data['email'] = $data['no_telp'] = $data['nik'] = null;
        }
        // nik bukan kolom tabel pengaduan, hanya dipakai untuk mencari penduduk_id
        $nik = $data['nik'] ?? null;
        unset($data['nik']);
        $data['penduduk_id'] = null;
        if ($nik) {
            $data['penduduk_id'] = Penduduk::query()->where('nik', $nik)->value('id');
            if (!$data['penduduk_id']) {
                throw ValidationException::withMessages(['nik' => 'NIK tidak terdaftar di data penduduk Desa Bonne-Bonne.']);
            }
        }
        if (!self::KATEGORI[$data['kategori']]) $data['lokasi'] = null;

        try {
            if ($r->hasFile('bukti_foto')) {
                $data['bukti_foto'] = $r->file('bukti_foto')->store('pengaduan/bukti', 'public');
            }
            $data['nomor_tiket'] = 'ADU-' . now()->format('Ymd') . '-' . strtoupper(Str::random(6));

            $status = Pengaduan::create($data);
            if (!$status) throw new Exception('Gagal Mengirim Pengaduan');
            return back()->with('flash', [
                'status' => true,
                'message' => 'Pengaduan Anda Berhasil Dikirim',
                // hanya kolom yang perlu ditampilkan ke pelapor, bukan seluruh baris
                'pengaduan' => $status->only(['nomor_tiket', 'kategori', 'judul']) + ['status' => 'Menunggu'],
            ]);
        } catch (Exception $e) {
            if (!empty($data['bukti_foto']) && $r->hasFile('bukti_foto')) Storage::disk('public')->delete($data['bukti_foto']);
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }
}
