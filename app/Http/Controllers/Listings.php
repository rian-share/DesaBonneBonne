<?php

namespace App\Http\Controllers;

use Exception;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\CategoryListings;
use App\Models\Listing;
use Illuminate\Support\Facades\Storage;

class Listings extends Controller
{
    public function showListing(Request $r)
    {
        return Inertia::render('admin/Layanan/listings', [
            'kategori' => Inertia::defer(fn() => CategoryListings::with('listings')->get()),
            'listings' => Inertia::defer(fn() => Listing::query()
                ->with('kategori')
                ->when(
                    $r->search,
                    fn($query, $search) => $query->where('category_id', $search)
                        ->orWhere('nama_listing', $search)
                        ->orWhere('alamat_lengkap', $search)
                        ->orWhere('kontak_pemilik', $search)
                )
                ->get()),
        ]);
    }

    public function addKategori(Request $r)
    {
        $data = $r->validate([
            'nama_kategori' => 'required',
            'icon_marker' => 'required'
        ]);

        try {
            if ($r->id) {
                $kategori = CategoryListings::query()->where('id', $r->id)->first();
                $status = $kategori->update($data);
                if(!$status) throw new Exception("Anda Gagal Memperbarui Data Kategori $kategori->nama_kategori");
                return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Memperbarui Data Kategori $kategori->nama_kategori"]);
            }
            $sudahAda = CategoryListings::query()->where('nama_kategori', $data['nama_kategori'])->exists();
            if ($sudahAda) throw new Exception("Anda Sudah Menambahkan Kategori Ini '$data[nama_kategori]'");
            $status = CategoryListings::query()->create($data);
            if (!$status) throw new Exception('Anda Gagal Menambahkan Category Listings');
            return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Menambahkan Category']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function addListings(Request $r)
    {
        $isUpdate = $r->filled('id');

        $fotoRule = $isUpdate
            ? ($r->hasFile('foto') ? 'image|mimes:jpg,jpeg,png,webp|max:2048' : 'nullable')
            : 'required|image|mimes:jpg,jpeg,png,webp|max:2048';

        $validated = $r->validate([
            'kategori'        => 'required|exists:categories_listing,id',
            'nama_listing'   => 'required|string|max:150',
            'deskripsi'      => 'nullable|string',
            'alamat_lengkap' => 'required|string',
            'latitude'       => 'required|numeric|between:-90,90',
            'longitude'      => 'required|numeric|between:-180,180',
            'kontak_pemilik' => 'nullable|string|max:30',
            'jam_operasional' => 'nullable|string|max:100',
            'rentang_harga'  => 'nullable|string|max:100',
            'status_aktif'   => 'nullable|boolean',
            'foto'            => $fotoRule,
        ], [
            'kategori.required'       => 'Kategori listing wajib dipilih.',
            'kategori.exists'         => 'Kategori yang dipilih tidak terdaftar di sistem.',
            'nama_listing.required'   => 'Nama tempat atau usaha wajib diisi.',
            'nama_listing.max'        => 'Nama listing tidak boleh lebih dari 150 karakter.',
            'alamat_lengkap.required' => 'Alamat lengkap wajib diisi.',
            'latitude.required'       => 'Titik latitude wajib ditentukan dari peta.',
            'latitude.numeric'        => 'Nilai latitude harus berupa angka desimal.',
            'latitude.between'        => 'Koordinat latitude berada di luar rentang geografis yang valid.',
            'longitude.required'      => 'Titik longitude wajib ditentukan dari peta.',
            'longitude.numeric'       => 'Nilai longitude harus berupa angka desimal.',
            'longitude.between'       => 'Koordinat longitude berada di luar rentang geografis yang valid.',
            'kontak_pemilik.max'      => 'Nomor kontak pemilik maksimal 30 karakter.',
            'jam_operasional.max'     => 'Teks jam operasional maksimal 100 karakter.',
            'rentang_harga.max'       => 'Teks rentang harga maksimal 100 karakter.',
            'foto.required'           => 'Anda harus memasukkan foto agar nantinya bisa ditampilkan.',
            'foto.image'              => 'File yang diunggah harus berupa gambar.',
            'foto.mimes'              => 'Format gambar yang diperbolehkan hanya JPG, JPEG, PNG, dan WEBP.',
            'foto.max'                => 'Ukuran masing-masing foto tidak boleh melebihi 2MB.',
        ]);

        try {
            $payload = [
                'category_id'     => $validated['kategori'],
                'nama_listing'    => $validated['nama_listing'],
                'deskripsi'       => $validated['deskripsi'] ?? null,
                'alamat_lengkap'  => $validated['alamat_lengkap'],
                'latitude'        => $validated['latitude'],
                'longitude'       => $validated['longitude'],
                'kontak_pemilik'  => $validated['kontak_pemilik'] ?? null,
                'jam_operasional' => $validated['jam_operasional'] ?? null,
                'rentang_harga'   => $validated['rentang_harga'] ?? null,
                'status_aktif'    => $r->status_aktif,
            ];

            if ($isUpdate) {
                $listing = Listing::query()->where('id', $r->id)->first();
                $path_foto = $listing->foto_json['foto'] ?? null;
                if ($r->hasFile('foto')) {
                    if ($path_foto && Storage::disk('public')->exists($path_foto)) {
                        Storage::disk('public')->delete($path_foto);
                    }
                    $path_foto = $r->file('foto')->store('listings', 'public');
                }

                $payload['foto_json'] = ['foto' => $path_foto];
                $listing->update($payload);

                return back()->with('flash', [
                    'status'  => true,
                    'message' => 'Anda Berhasil Memperbarui Data Listing'
                ]);
            }

            $path_foto = $r->file('foto')->store('listings', 'public');
            $payload['foto_json'] = ['foto' => $path_foto];

            Listing::create($payload);

            return back()->with('flash', [
                'status'  => true,
                'message' => 'Anda Berhasil Menambahkan Listing Baru'
            ]);
        } catch (Exception $e) {
            return back()->with('flash', [
                'status'  => false,
                'message' => $e->getMessage()
            ]);
        }
    }
    public function deleteListing($id)
    {
        try {
            $data = Listing::query()->where('id', $id)->first();
            $delete = $data->delete();
            if (!$delete) throw new Exception("Anda Gagal Menghapus Data $data->nama_listing");
            Storage::disk('public')->delete($data->foto_json['foto']);
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menghapus Data $data->nama_listing"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function deleteKategori($id)
    {
        try {
            $data = CategoryListings::query()->where('id', $id)->first();
            $isDelete = $data->delete();
            if (!$isDelete) throw new Exception("Anda Gagal Menghapus Data $data->nama_kategori");
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menghapus Data $data->nama_kategori"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }
}
