<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Profil_Desa;
use Exception;
use Illuminate\Support\Facades\Storage;
use App\Models\Artikel;
use App\Models\Galeri;
use App\Models\PotensiDesa;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Throwable;

class DashboardAdmin extends Controller
{
    public function dashboardAdmin()
    {
        return Inertia::render('admin/dashboardPage');
    }

    public function cms(Request $r)
    {
        return Inertia::render('admin/CMS/cms', [
            'img' => Inertia::defer(fn() => Profil_Desa::where('key', 'gambar-beranda')->first()?->data_value['img'] ?? null, 'img'),
            'profil_kepdes' => Inertia::defer(fn() => Profil_Desa::where('key', 'profil-kepdes')->first()?->data_value, 'img'),
            'visi_misi' => Inertia::defer(fn() => Profil_Desa::where('key', 'visi-misi')->first()?->data_value, 'img'),
            'bagan_desa' => Inertia::defer(fn() => Profil_Desa::whereIn('key', ['bagan-pemerintahan-desa', 'bagan-bpd'])
                ->get()
                ->mapWithKeys(fn($p) => [$p->key => $p->data_value['img'] ?? null]), 'img'),
            'jam_pelayanan' => Inertia::defer(fn() => Profil_Desa::where('key', 'jam-pelayanan')->first()?->data_value, 'img'),
            'kontak_desa' => Inertia::defer(fn() => Profil_Desa::where('key', 'kontak-desa')->first()?->data_value, 'img'),
            'wilayah_desa' => Inertia::defer(fn() => Profil_Desa::where('key', 'wilayah-desa')->first()?->data_value, 'img'),
            'artikel' => Inertia::defer(fn() => Artikel::with('user:id,nama_operator')
                ->when($r->search, fn($q, $search) => $q->where('judul', 'like', "%{$search}%"))
                ->when($r->status, fn($q, $status) => $q->where('status', $status))
                ->latest()
                ->paginate(10)
                ->withQueryString(), 'artikel'),
            'statistik_artikel' => Inertia::defer(fn() => [
                'total' => Artikel::count(),
                'terbit' => Artikel::where('status', 'Terbit')->count(),
                'draf' => Artikel::where('status', 'Draf')->count(),
                'dilihat' => (int) Artikel::sum('jumlah_dilihat'),
                // hanya artikel terbit yang pernah dibaca; null jika belum ada agar kartunya disembunyikan
                'terpopuler' => Artikel::where('status', 'Terbit')->where('jumlah_dilihat', '>', 0)->orderByDesc('jumlah_dilihat')->first(),
            ], 'artikel'),
            'kategori_artikel' => Inertia::defer(fn() => Artikel::distinct()->orderBy('kategori')->pluck('kategori'), 'artikel'),
            // nama parameter halaman sendiri agar tidak bentrok dengan pagination artikel (?page=)
            'galeri' => Inertia::defer(fn() => Galeri::latest()
                ->when($r->search_galeri, fn($q, $search) => $q->where('judul', 'like', "%{$search}%"))
                ->when($r->tipe_galeri, fn($q, $tipe) => $q->where('tipe', $tipe))
                ->paginate(10, ['*'], 'page_galeri')
                ->withQueryString(), 'galeri'),
            'statistik_galeri' => Inertia::defer(fn() => [
                'total' => Galeri::count(),
                'foto' => Galeri::where('tipe', 'Foto')->count(),
                'video' => Galeri::where('tipe', 'Video')->count(),
                'kategori' => Galeri::distinct()->count('kategori'),
            ], 'galeri'),
            // jumlah potensi desa sedikit, jadi tanpa paginasi; pencarian & filter dilakukan di sisi klien
            'potensi' => Inertia::defer(fn() => PotensiDesa::latest()->get(), 'potensi'),
        ]);
    }

    public function addJamPelayanan(Request $r)
    {
        $data = $r->validate([
            'senin_kamis' => 'required|string|max:50',
            'jumat' => 'required|string|max:50',
            'sabtu_minggu' => 'required|string|max:50',
        ], [
            'senin_kamis.required' => 'Jam pelayanan Senin - Kamis wajib diisi.',
            'senin_kamis.max' => 'Jam pelayanan Senin - Kamis maksimal 50 karakter.',
            'jumat.required' => 'Jam pelayanan Jumat wajib diisi.',
            'jumat.max' => 'Jam pelayanan Jumat maksimal 50 karakter.',
            'sabtu_minggu.required' => 'Jam pelayanan Sabtu - Minggu wajib diisi, tulis "Tutup" jika libur.',
            'sabtu_minggu.max' => 'Jam pelayanan Sabtu - Minggu maksimal 50 karakter.',
        ]);
        try {
            Profil_Desa::updateOrCreate(['key' => 'jam-pelayanan'], ['data_value' => $data]);
            return back()->with('flash', ['status' => true, 'message' => 'Berhasil Menyimpan Jam Pelayanan']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function addKontakDesa(Request $r)
    {
        $data = $r->validate([
            'alamat' => 'required|string|max:255',
            'email' => 'required|email|max:100',
            'telepon' => 'required|string|max:20',
        ], [
            'alamat.required' => 'Alamat kantor desa wajib diisi.',
            'alamat.max' => 'Alamat kantor desa maksimal 255 karakter.',
            'email.required' => 'Email kantor desa wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'email.max' => 'Email maksimal 100 karakter.',
            'telepon.required' => 'Nomor telepon wajib diisi.',
            'telepon.max' => 'Nomor telepon maksimal 20 karakter.',
        ]);
        try {
            Profil_Desa::updateOrCreate(['key' => 'kontak-desa'], ['data_value' => $data]);
            return back()->with('flash', ['status' => true, 'message' => 'Berhasil Menyimpan Kontak Kantor Desa']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function addWilayahDesa(Request $r)
    {
        $data = $r->validate([
            'luas_wilayah' => 'required|numeric|min:0|max:1000000',
            'utara' => 'required|string|max:100',
            'timur' => 'required|string|max:100',
            'selatan' => 'required|string|max:100',
            'barat' => 'required|string|max:100',
        ], [
            'luas_wilayah.required' => 'Luas wilayah wajib diisi.',
            'luas_wilayah.numeric' => 'Luas wilayah harus berupa angka (hektare).',
            'luas_wilayah.min' => 'Luas wilayah tidak boleh negatif.',
            'luas_wilayah.max' => 'Luas wilayah terlalu besar, pastikan satuannya hektare.',
            '*.required' => 'Batas wilayah wajib diisi.',
            '*.max' => 'Batas wilayah maksimal 100 karakter.',
        ]);
        try {
            $data['luas_wilayah'] = (float) $data['luas_wilayah'];
            Profil_Desa::updateOrCreate(['key' => 'wilayah-desa'], ['data_value' => $data]);
            return back()->with('flash', ['status' => true, 'message' => 'Berhasil Menyimpan Wilayah Desa']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function saveArtikel(Request $r, ?Artikel $artikel = null)
    {
        $data = $r->validate([
            'judul' => 'required|string|max:255',
            'kategori' => 'required|string|max:50',
            'isi_konten' => 'required|string',
            'status' => 'required|in:Draf,Terbit',
            'gambar_utama' => 'nullable|image|max:2000',
        ]);
        try {
            $slug = Str::slug($data['judul']);
            if (Artikel::where('slug', $slug)->where('id', '!=', $artikel?->id)->exists()) {
                $slug .= '-' . Str::lower(Str::random(5));
            }
            $data['slug'] = $slug;
            $data['tanggal_terbit'] = $data['status'] === 'Terbit' ? ($artikel?->tanggal_terbit ?? now()) : null;

            if ($r->hasFile('gambar_utama')) {
                if ($artikel?->gambar_utama) Storage::disk('public')->delete($artikel->gambar_utama);
                $data['gambar_utama'] = $r->file('gambar_utama')->store('artikel', 'public');
            } else {
                unset($data['gambar_utama']);
            }

            if ($artikel) {
                $artikel->update($data);
                return back()->with('flash', ['status' => true, 'message' => 'Berhasil Memperbarui Artikel']);
            }
            Artikel::create([...$data, 'penulis_id' => $r->user()->id]);
            return back()->with('flash', ['status' => true, 'message' => 'Berhasil Menambahkan Artikel']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function deleteArtikel(Artikel $artikel)
    {
        try {
            if ($artikel->gambar_utama) Storage::disk('public')->delete($artikel->gambar_utama);
            $artikel->delete();
            return back()->with('flash', ['status' => true, 'message' => 'Berhasil Menghapus Artikel']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function addGambarProfil(Request $r)
    {
        // dd($r->file('image'));
        $r->validate(
            [
                // dibatasi agar request tidak bisa menimpa baris profil_desa lain (mis. jam-pelayanan)
                'key' => 'required|in:gambar-beranda,bagan-pemerintahan-desa,bagan-bpd',
                'image' => 'required|image|max:2000'
            ],
            [
                'key.required' => 'Jenis gambar wajib diisi.',
                'key.in' => 'Jenis gambar tidak valid.',
                'image.required' => 'Gambar wajib dipilih.',
                'image.image' => 'Berkas harus berupa gambar (JPG, PNG, atau WEBP).',
                'image.max' => 'Ukuran gambar maksimal 2 MB.',
            ]
        );
        try {
            $isUpdate = Profil_Desa::where('key', $r->key)->exists();
            if ($isUpdate) {
                $Img = Profil_Desa::where('key', $r->key)->first()?->data_value['img'] ?? null;
                $image =  $r->file('image')?->store('dashboard', 'public');
                $status = Profil_Desa::where('key', $r->key)->update([
                    'data_value' => [
                        'img' => $image
                    ]
                ]);
                if (!$status) {
                    Storage::disk('public')->delete($image);
                    throw new Exception('Gagal Menyimpan Gambar');
                }
                // gambar lama baru dihapus setelah gambar baru pasti tersimpan
                if ($Img) Storage::disk('public')->delete($Img);
                return back()->with('flash', ['message' => 'Berhasil Memperbarui Gambar', 'status' => true]);
            } else {
                $image =  $r->file('image')?->store('dashboard', 'public');
                $status = Profil_Desa::create([
                    'key' => $r->key,
                    'data_value' => [
                        'img' => $image
                    ]
                ]);

                if (!$status) throw new Exception('Gagal Menyimpan Gamba');
                return back()->with('flash', ['message' => 'Berhasil Menyimpan Gambar', 'status' => true]);
            }
        } catch (Exception $e) {
            return back()->with('flash', ['message' => $e->getMessage(), 'status' => false]);
        }
    }

    public function deleteGambarProfil(string $key)
    {
        try {
            $profil = Profil_Desa::where('key', $key)->first();
            if (!$profil) throw new Exception('Gambar tidak ditemukan');
            $img = $profil->data_value['img'] ?? null;
            $profil->delete();
            if ($img) Storage::disk('public')->delete($img);
            return back()->with('flash', ['message' => 'Berhasil Menghapus Gambar', 'status' => true]);
        } catch (Exception $e) {
            return back()->with('flash', ['message' => $e->getMessage(), 'status' => false]);
        }
    }

    public function addProfilKepdes(Request $r)
    {
        $r->validate([
            'key' => 'required|in:profil-kepdes',
            'foto_kepdes' => 'nullable|image|max:2000',
            'nama_kepdes' => 'required',
            'kata_sambutan' => 'required'
        ], [
            'key.required' => 'Jenis data profil wajib diisi.',
            'key.in' => 'Jenis data profil tidak valid.',
            'foto_kepdes.image' => 'Foto kepala desa harus berupa gambar (JPG, PNG, atau WEBP).',
            'foto_kepdes.max' => 'Ukuran foto kepala desa maksimal 2 MB.',
            'nama_kepdes.required' => 'Nama kepala desa wajib diisi.',
            'kata_sambutan.required' => 'Kata sambutan wajib diisi.',
        ]);
        try {
            $isUpdate = Profil_Desa::where('key', $r->key)->exists();
            if ($isUpdate) {
                $profil = Profil_Desa::where('key', $r->key)->first();
                $currentData = $profil->data_value ?? [];
                $gambarLama = $currentData['foto_kepdes'] ?? null;
                $foto_kepdes = $gambarLama;

                if ($r->hasFile('foto_kepdes')) {
                    $foto_kepdes = $r->file('foto_kepdes')->store('dashboard', 'public');
                }

                $status = Profil_Desa::where('key', $r->key)->update([
                    'data_value' => [
                        'foto_kepdes' => $foto_kepdes,
                        'nama_kepdes' => $r->nama_kepdes,
                        'kata_sambutan' => $r->kata_sambutan
                    ]
                ]);
                if (!$status) {
                    if ($foto_kepdes !== $gambarLama) Storage::disk('public')->delete($foto_kepdes);
                    throw new Exception('Gagal Memperbarui Profil Kepala Desa');
                }
                // foto lama baru dihapus setelah data dengan foto baru pasti tersimpan
                if ($gambarLama && $foto_kepdes !== $gambarLama) Storage::disk('public')->delete($gambarLama);

                return back()->with('flash', ['message' => 'Berhasil Memperbarui Profil Kepala Desa', 'status' => true]);
            } else {
                $foto_kepdes = $r->file('foto_kepdes')?->store('dashboard', 'public');
                $status = Profil_Desa::create([
                    'key' => $r->key,
                    'data_value' => [
                        'foto_kepdes' => $foto_kepdes,
                        'nama_kepdes' => $r->nama_kepdes,
                        'kata_sambutan' => $r->kata_sambutan
                    ]
                ]);
                if (!$status) throw new Exception(' Gagal Menyimpan Profil Kepala Desa');
                return back()->with('flash', ['message' => 'Berhasil Menyimpan Profil Kepala Desa', 'status' => true]);
            }
        } catch (Exception $e) {
            return back()->with('flash', ['message' => $e->getMessage(), 'status' => false]);
        }
    }

    public function addVisiMisi(Request $r)
    {
        $r->validate([
            'key' => 'required|in:visi-misi',
            'visi' => 'required|string',
            'misidesa' => 'required',
            'misidesa.*.misi' => 'required|string'
        ], [
            'key.required' => 'Jenis data profil wajib diisi.',
            'key.in' => 'Jenis data profil tidak valid.',
            'visi.required' => 'Visi desa wajib diisi.',
            'visi.string' => 'Visi desa harus berupa teks.',
            'misidesa.required' => 'Minimal isi satu poin misi desa.',
            'misidesa.*.misi.required' => 'Poin misi tidak boleh kosong.',
            'misidesa.*.misi.string' => 'Poin misi harus berupa teks.',
        ]);

        $isUpdate = Profil_Desa::where('key', $r->key)->exists();
        try {
            if ($isUpdate) {
                $status =  Profil_Desa::where('key', $r->key)->update([
                    'data_value' => [
                        'visi' => $r->visi,
                        'misi' => [...$r->misidesa]
                    ]
                ]);
                if (!$status) throw new Exception('Anda Gagal Mengapdate Visi Misi');
                return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Mengapdate Visi Misi']);
            } else {
                $status = Profil_Desa::create([
                    'key' => $r->key,
                    'data_value' => [
                        'visi' => $r->visi,
                        'misi' => [...$r->misidesa]
                    ]
                ]);
                if (!$status) throw new Exception('Anda Gagal Menambahkan Visi Misi');
                return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Menambahkan Visi Misi']);
            }
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function addMedia(Request $r, ?Galeri $galeri = null)
    {
        // Saat edit, berkas lama dikirim balik apa adanya jika tidak diganti
        $berkasTetap = $galeri
            && !$r->hasFile('tautan_berkas')
            && $r->tipe === $galeri->tipe
            && $r->tautan_berkas === $galeri->tautan_berkas;

        // Foto selalu file; Video boleh file unggahan atau tautan URL
        $aturanBerkas = match (true) {
            $berkasTetap => 'required|string',
            $r->tipe === 'Foto' => 'required|image|mimes:jpeg,png,webp|max:2000',
            $r->hasFile('tautan_berkas') => 'required|file|mimetypes:video/mp4,video/webm,video/quicktime|max:51200',
            default => 'required|url|max:255',
        };

        $data = $r->validate([
            'judul' => 'required|string|max:150',
            'kategori' => 'required|string|max:50|in:Kegiatan,Profil,Pembangunan,Kesehatan,Budaya,Pemerintahan,Bansos',
            'tipe' => 'required|in:Foto,Video',
            'tautan_berkas' => $aturanBerkas,
            'deskripsi' => 'nullable|string',
        ], [
            'judul.required' => 'Judul media wajib diisi.',
            'judul.max' => 'Judul media maksimal 150 karakter.',
            'kategori.required' => 'Kategori media wajib dipilih.',
            'kategori.max' => 'Kategori media maksimal 50 karakter.',
            'kategori.in' => 'Kategori media tidak valid.',
            'tipe.required' => 'Tipe media wajib dipilih.',
            'tipe.in' => 'Tipe media harus Foto atau Video.',
            'tautan_berkas.required' => $r->tipe === 'Foto' ? 'Berkas foto wajib diunggah.' : 'Unggah file video atau sisipkan tautan video.',
            'tautan_berkas.image' => 'Berkas harus berupa gambar.',
            'tautan_berkas.mimes' => 'Format foto harus JPG, PNG, atau WEBP.',
            'tautan_berkas.mimetypes' => 'Format video harus MP4, WEBM, atau MOV.',
            'tautan_berkas.file' => 'Berkas video tidak valid.',
            'tautan_berkas.max' => match (true) {
                $r->tipe === 'Foto' => 'Ukuran foto maksimal 2 MB.',
                $r->hasFile('tautan_berkas') => 'Ukuran video maksimal 50 MB.',
                default => 'Tautan video maksimal 255 karakter.',
            },
            'tautan_berkas.url' => 'Tautan video tidak valid, contoh: https://www.youtube.com/watch?v=...',
        ]);

        try {
            if ($r->hasFile('tautan_berkas')) {
                $file = $r->file('tautan_berkas');
                if (str_starts_with($file->getMimeType(), 'image/')) {
                    $data['tautan_berkas'] = $file->store('galeri/foto', 'public');
                } else {
                    $data['tautan_berkas'] = $file->store('galeri/video', 'public');
                }
            }
            if ($galeri) {
                $berkasLama = $galeri->tautan_berkas;
                $status = $galeri->update($data);
                if (!$status) throw new Exception('Gagal Memperbarui Media');
                if ($berkasLama !== $galeri->tautan_berkas) $this->hapusBerkasGaleri($berkasLama);
                return back()->with('flash', ['status' => true, 'message' => 'Berhasil Memperbarui Media']);
            }
            $status = Galeri::create($data);
            if (!$status) throw new Exception('Gagal Menambahkan Media');
            return back()->with('flash', ['status' => true, 'message' => 'Berhasil Menambahkan Media']);
        } catch (Exception $e) {
            if (!empty($data['tautan_berkas']) && $r->hasFile('tautan_berkas')) Storage::disk('public')->delete($data['tautan_berkas']);
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function deleteMedia(Galeri $galeri)
    {
        try {
            $this->hapusBerkasGaleri($galeri->tautan_berkas);
            $galeri->delete();
            return back()->with('flash', ['status' => true, 'message' => 'Berhasil Menghapus Media']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function savePotensi(Request $r, ?PotensiDesa $potensi = null)
    {
        $data = $r->validate([
            'judul' => 'required|string|max:150',
            // satu kategori hanya boleh punya satu halaman potensi
            'kategori' => ['required', 'in:Pertanian,Perkebunan,Peternakan,Perikanan,UMKM,Wisata', Rule::unique('potensi_desa', 'kategori')->ignore($potensi?->id)],
            'ringkasan' => 'required|string|max:300',
            'isi_konten' => 'required|string',
            'is_aktif' => 'required|boolean',
            // gambar wajib saat tambah, opsional saat edit (gambar lama dipertahankan)
            'gambar' => [$potensi ? 'nullable' : 'required', 'image', 'mimes:jpeg,png,webp', 'max:2000'],
        ], [
            'judul.required' => 'Judul potensi wajib diisi.',
            'judul.max' => 'Judul potensi maksimal 150 karakter.',
            'kategori.required' => 'Kategori potensi wajib dipilih.',
            'kategori.in' => 'Kategori potensi tidak valid.',
            'kategori.unique' => 'Kategori ini sudah punya halaman potensi. Edit potensi yang sudah ada.',
            'ringkasan.required' => 'Ringkasan wajib diisi.',
            'ringkasan.max' => 'Ringkasan maksimal 300 karakter.',
            'isi_konten.required' => 'Isi potensi wajib diisi.',
            'is_aktif.required' => 'Status tampil wajib dipilih.',
            'gambar.required' => 'Gambar potensi wajib diunggah.',
            'gambar.image' => 'Berkas harus berupa gambar.',
            'gambar.mimes' => 'Format gambar harus JPG, PNG, atau WEBP.',
            'gambar.max' => 'Ukuran gambar maksimal 2 MB.',
        ]);
        try {
            $slug = Str::slug($data['judul']);
            if (PotensiDesa::where('slug', $slug)->where('id', '!=', $potensi?->id)->exists()) {
                $slug .= '-' . Str::lower(Str::random(5));
            }
            $data['slug'] = $slug;

            if ($r->hasFile('gambar')) {
                $data['gambar'] = $r->file('gambar')->store('potensi', 'public');
            } else {
                unset($data['gambar']);
            }

            if ($potensi) {
                $gambarLama = $potensi->gambar;
                $potensi->update($data);
                // gambar lama baru dihapus setelah data dengan gambar baru pasti tersimpan
                if (isset($data['gambar'])) Storage::disk('public')->delete($gambarLama);
                return back()->with('flash', ['status' => true, 'message' => 'Berhasil Memperbarui Potensi Desa']);
            }
            PotensiDesa::create([...$data, 'penulis_id' => $r->user()?->id]);
            return back()->with('flash', ['status' => true, 'message' => 'Berhasil Menambahkan Potensi Desa']);
        } catch (Exception $e) {
            if (isset($data['gambar'])) Storage::disk('public')->delete($data['gambar']);
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function deletePotensi(PotensiDesa $potensi)
    {
        try {
            $potensi->delete();
            Storage::disk('public')->delete($potensi->gambar);
            return back()->with('flash', ['status' => true, 'message' => 'Berhasil Menghapus Potensi Desa']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    // tautan video (http/https) bukan file di storage, jadi tidak dihapus
    private function hapusBerkasGaleri(?string $path): void
    {
        if ($path && !preg_match('/^https?:\/\//', $path)) Storage::disk('public')->delete($path);
    }

    public function readPengajuan(Request $r, $notikasi_id)
    {
        try {
            if($notikasi_id === 'all'){
                $r->user()->unreadNotifications()->update(['read_at' => now()]);
                return redirect()->back();
            }
            $data = $r->user()->notifications()->find($notikasi_id);
            if (!$data) throw new Exception('Notifikasi tidak ditemukan');
            $data->markAsRead();
            $path_relative = parse_url($data->data['url'], PHP_URL_PATH);
            $query_string = parse_url($data->data['url'], PHP_URL_QUERY);
            $path = $path_relative . ($query_string ? '?' .$query_string : '');
            return redirect()->to($path);
        } catch (Throwable $_) {
            return back()->withErrors([
                'message' => 'Notifikasi tidak ditemukan atau gagal diproses.'
            ]);
        }
    }
}
