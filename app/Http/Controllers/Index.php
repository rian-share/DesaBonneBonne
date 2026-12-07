<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Profil_Desa;
use App\Models\Artikel;
use App\Models\Galeri;
use App\Models\User;
use App\Models\Penduduk;
use App\Models\Apbs_Items;
use App\Models\Apbs_Kelompok;
use App\Models\PotensiDesa;
use App\Models\Ppid_subkategori;
use App\Models\Ppid_documents;
class Index extends Controller
{
    public function index()
    {
        // urutan hierarki jabatan untuk struktur organisasi, sama dengan enum role di tabel users
        $urutanRole = ['kades', 'sekdes', 'kaur_perencanaan', 'kaur_keuangan', 'kasi_pemerintahan', 'kasi_kesra', 'kasi_pelayanan'];

        // gambar header dikirim langsung (tampil pertama); bagian lain dimuat susulan dalam satu grup
        // sehingga halaman cepat tampil dengan skeleton per bagian
        return Inertia::render('Home/home', [
            'img' => Profil_Desa::where('key', 'gambar-beranda')->first()?->data_value['img'] ?? null,
            'profil_kepdes' => Inertia::defer(fn() => Profil_Desa::where('key', 'profil-kepdes')->first()?->data_value, 'beranda'),
            'artikel' => Inertia::defer(fn() => Artikel::with('user:id,nama_operator')
                ->where('status', 'Terbit')
                ->latest('tanggal_terbit')
                ->take(4)
                ->get(['id', 'judul', 'slug', 'gambar_utama', 'tanggal_terbit', 'jumlah_dilihat', 'penulis_id']), 'beranda'),
            'galeri' => Inertia::defer(fn() => Galeri::latest()
                ->take(8)
                ->get(['id', 'judul', 'tipe', 'kategori', 'tautan_berkas']), 'beranda'),
            // halaman publik: hanya kolom yang aman ditampilkan, email/no_hp/nip/tanda tangan tidak ikut terkirim
            'aparatur' => Inertia::defer(fn() => User::where('is_active', true)
                ->get(['id', 'role', 'nama_operator', 'jabatan', 'foto_profil'])
                ->sortBy(fn($u) => array_search($u->role, $urutanRole))
                ->values(), 'beranda'),
            // hanya angka agregat (data pribadi tidak dikirim); warga pindah/meninggal bukan lagi penduduk desa
            'statistik_penduduk' => Inertia::defer(fn() => array_map('intval', (array) Penduduk::whereNotIn('status_mutasi', ['Pindah', 'Meninggal'])
                ->toBase()
                ->selectRaw("count(*) as total, sum(jenis_kelamin = 'L') as laki, sum(jenis_kelamin = 'P') as perempuan, count(distinct no_kk) as kepala_keluarga")
                ->first()), 'beranda'),
            'apbs' => Inertia::defer(fn() => $this->ringkasanApbs(), 'beranda'),
            'potensi' => Inertia::defer(fn() => PotensiDesa::where('is_aktif', true)->latest()->get(['id', 'judul', 'slug', 'ringkasan', 'gambar']), 'beranda'),
        ]);
    }

    public function profil()
    {
        // semua data dimuat susulan dalam satu grup agar halaman langsung tampil dengan skeleton per bagian;
        // value()/pluck() lewat Eloquent tetap meng-cast data_value ke array
        return Inertia::render('Profil/profil', [
            'visi_misi' => Inertia::defer(fn() => Profil_Desa::where('key', 'visi-misi')->value('data_value'), 'profil'),
            'bagan' => Inertia::defer(function () {
                $bagan = Profil_Desa::whereIn('key', ['bagan-pemerintahan-desa', 'bagan-bpd'])->pluck('data_value', 'key');
                return [
                    'pemerintahan' => $bagan['bagan-pemerintahan-desa']['img'] ?? null,
                    'bpd' => $bagan['bagan-bpd']['img'] ?? null,
                ];
            }, 'profil'),
            'wilayah' => Inertia::defer(fn() => Profil_Desa::where('key', 'wilayah-desa')->value('data_value'), 'profil'),
            // sama dengan angka di beranda: warga pindah/meninggal tidak dihitung
            'jumlah_penduduk' => Inertia::defer(fn() => Penduduk::whereNotIn('status_mutasi', ['Pindah', 'Meninggal'])->count(), 'profil'),
        ]);
    }

    public function daftarBerita(Request $r)
    {
        $terbit = fn() => Artikel::where('status', 'Terbit');

        return Inertia::render('Berita/daftarBerita', [
            // filter dikirim langsung agar input pencarian & kategori aktif tampil tanpa menunggu data
            'filter' => ['search' => $r->search, 'kategori' => $r->kategori],
            'kategori' => Inertia::defer(fn() => $terbit()->distinct()->orderBy('kategori')->pluck('kategori'), 'berita'),
            'artikel' => Inertia::defer(fn() => $terbit()->with('user:id,nama_operator')
                ->when($r->search, fn($q, $search) => $q->where('judul', 'like', "%{$search}%"))
                ->when($r->kategori, fn($q, $kategori) => $q->where('kategori', $kategori))
                ->latest('tanggal_terbit')
                ->select(['id', 'judul', 'slug', 'kategori', 'gambar_utama', 'tanggal_terbit', 'jumlah_dilihat', 'penulis_id'])
                // cuplikan dipotong di database agar isi artikel lengkap tidak ikut terkirim
                ->selectRaw('LEFT(isi_konten, 180) as cuplikan')
                ->paginate(9)
                ->withQueryString(), 'berita'),
        ]);
    }

    public function showBerita(Artikel $artikel)
    {
        // draf belum boleh dibaca publik
        abort_unless($artikel->status === 'Terbit', 404);

        return Inertia::render('Berita/detailBerita', [
            // judul dikirim langsung untuk <title>; isi dimuat susulan dengan skeleton
            'judul' => $artikel->judul,
            'artikel' => Inertia::defer(function () use ($artikel) {
                // dihitung di sini, bukan di badan method: permintaan awal + susulan sama-sama memanggil method ini
                $artikel->increment('jumlah_dilihat');
                return $artikel->load('user:id,nama_operator')
                    ->only(['id', 'judul', 'kategori', 'isi_konten', 'gambar_utama', 'tanggal_terbit', 'jumlah_dilihat', 'user']);
            }, 'berita'),
            'lainnya' => Inertia::defer(fn() => Artikel::with('user:id,nama_operator')
                ->where('status', 'Terbit')
                ->whereKeyNot($artikel->id)
                ->latest('tanggal_terbit')
                ->take(3)
                ->get(['id', 'judul', 'slug', 'gambar_utama', 'tanggal_terbit', 'jumlah_dilihat', 'penulis_id']), 'berita'),
        ]);
    }

    public function daftarGaleri(Request $r)
    {
        return Inertia::render('Galeri/galeri', [
            // filter dikirim langsung agar tombol tipe & kategori aktif tampil tanpa menunggu data
            'filter' => ['tipe' => $r->tipe, 'kategori' => $r->kategori],
            'kategori' => Inertia::defer(fn() => Galeri::distinct()->orderBy('kategori')->pluck('kategori'), 'galeri'),
            'galeri' => Inertia::defer(fn() => Galeri::latest()
                ->when(in_array($r->tipe, ['Foto', 'Video']), fn($q) => $q->where('tipe', $r->tipe))
                ->when($r->kategori, fn($q, $kategori) => $q->where('kategori', $kategori))
                ->paginate(12, ['id', 'judul', 'tipe', 'kategori', 'tautan_berkas', 'created_at'])
                ->withQueryString(), 'galeri'),
        ]);
    }

    public function ppid()
    {
        // publik hanya melihat dokumen yang dipublikasikan; file_path tidak dikirim, unduhan lewat rute download (cek status terbit)
        $kolomDokumen = ['id', 'ppid_sub_kategori_id', 'nama_dokumen', 'file_size', 'download_count', 'tanggal_terbit'];

        return Inertia::render('Ppid/ppid', [
            'subkategori' => Inertia::defer(fn() => Ppid_subkategori::with(['ppid_document' => fn($q) => $q
                    ->where('is_published', true)
                    ->latest('tanggal_terbit')
                    ->select($kolomDokumen)])
                ->orderBy('nama_sub_kategori')
                ->get(['id', 'kategori_ppid', 'nama_sub_kategori', 'deskripsi']), 'ppid'),
            'terbaru' => Inertia::defer(fn() => Ppid_documents::with('ppid_subkategoris:id,kategori_ppid,nama_sub_kategori')
                ->where('is_published', true)
                ->latest('tanggal_terbit')
                ->latest('id')
                ->take(5)
                ->get($kolomDokumen), 'ppid'),
            // tombol permohonan informasi diarahkan ke kontak kantor desa (CMS)
            'kontak' => Inertia::defer(fn() => Profil_Desa::where('key', 'kontak-desa')->value('data_value'), 'ppid'),
        ]);
    }

    public function daftarPotensi()
    {
        return Inertia::render('Potensi/daftarPotensi', [
            'potensi' => Inertia::defer(fn() => PotensiDesa::where('is_aktif', true)->latest()
                ->get(['id', 'judul', 'slug', 'kategori', 'ringkasan', 'gambar', 'jumlah_dilihat']), 'potensi'),
        ]);
    }

    public function showPotensi(PotensiDesa $potensi)
    {
        // potensi nonaktif disembunyikan dari publik
        abort_unless($potensi->is_aktif, 404);

        return Inertia::render('Potensi/detailPotensi', [
            // judul dikirim langsung untuk <title>; isi dimuat susulan dengan skeleton
            'judul' => $potensi->judul,
            'potensi' => Inertia::defer(function () use ($potensi) {
                // dihitung di sini, bukan di badan method: permintaan awal + susulan sama-sama memanggil method ini
                $potensi->increment('jumlah_dilihat');
                return $potensi->load('user:id,nama_operator')
                    ->only(['id', 'judul', 'kategori', 'isi_konten', 'gambar', 'jumlah_dilihat', 'created_at', 'user']);
            }, 'potensi'),
            'lainnya' => Inertia::defer(fn() => PotensiDesa::where('is_aktif', true)->whereKeyNot($potensi->id)->latest()
                ->get(['id', 'judul', 'slug', 'ringkasan', 'gambar']), 'potensi'),
        ]);
    }

    // tahun berjalan bila ada, selain itu tahun terakhir; rumus di Apbs_Kelompok::rekapPublik (sama dengan admin & infografis)
    private function ringkasanApbs(): ?array
    {
        $rekap = Apbs_Kelompok::rekapPublik();
        if ($rekap->isEmpty()) return null;
        return ($rekap->firstWhere('ringkasan.tahun', (int) date('Y')) ?? $rekap->last())['ringkasan'];
    }
}
