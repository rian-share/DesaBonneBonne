<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Ppid_subkategori;
use Exception;
use App\Models\Ppid_documents;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class PpidController extends Controller
{
    public function showPpid()
    {
        return Inertia::render('admin/Layanan/ppid', [
            'ppid_subKegori' => Inertia::defer(
                fn() => Ppid_subkategori::query()
                    ->with('ppid_document')
                    ->get()
            )
        ]);
    }

    public function addSubKategori(Request $r)
    {
        $validated = $r->validate([
            'kategori_ppid' => 'required',
            'nama_sub_kategori' => 'required|string|max:255',
            'deskripsi'         => 'nullable|string',
        ], [
            'kategori_ppid.required'   => 'Kategori PPID wajib dipilih.',
            'nama_sub_kategori.required' => 'Nama sub kategori wajib diisi.',
            'nama_sub_kategori.max'      => 'Nama sub kategori maksimal 255 karakter.',
        ]);

        try {
            if ($r->id) {
                $data = Ppid_subkategori::query()->where('id', $r->id)->first();
                $update = $data->update($validated);
                if (!$update) throw new Exception("Anda Gagal Mengapdate SubKategori $data->nama_sub_kategori");
                return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Mengapdate SubKategori $data->nama_sub_kategori"]);
            }
            $data = Ppid_subkategori::create($validated);
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menambahkan SubKategori untuk Kategori $data->kategori_ppid"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function addDocuments(Request $r)
    {
        $data = null;
        $valid = [
            [
                'ppid_sub_kategori_id' => 'required|exists:ppid_sub_kategoris,id',
                'nama_dokumen'         => 'required|string|max:255',
                'file_path'                 => 'required|file|mimes:pdf|max:10240',
                'tanggal_terbit'       => 'required|date',
                'is_published'         => 'boolean',
            ],
            [
                'ppid_sub_kategori_id.required' => 'Sub kategori PPID wajib dipilih.',
                'ppid_sub_kategori_id.exists'   => 'Sub kategori PPID tidak valid.',
                'nama_dokumen.required'         => 'Nama / Judul dokumen wajib diisi.',
                'file_path.required text'       => 'Berkas dokumen wajib diunggah.',
                'file_path.mimes'               => 'Format berkas harus berupa PDF, DOC, DOCX, XLS, atau XLSX.',
                'file_path.max'                 => 'Ukuran berkas maksimal adalah 10 MB.',
                'tanggal_terbit.required'       => 'Tanggal terbit wajib diisi.',
            ]
        ];
        if ($r->id) {
            $data = Ppid_documents::query()->where('id', $r->id)->first();
            if (!$r->file('file_path')) {
                $valid = [
                    [
                        'ppid_sub_kategori_id' => 'required|exists:ppid_sub_kategoris,id',
                        'nama_dokumen'         => 'required|string|max:255',
                        'file_path'               => 'required',
                        'tanggal_terbit'       => 'required|date',
                        'is_published'         => 'boolean',
                    ],
                    [
                        'ppid_sub_kategori_id.required' => 'Sub kategori PPID wajib dipilih.',
                        'ppid_sub_kategori_id.exists'   => 'Sub kategori PPID tidak valid.',
                        'nama_dokumen.required'         => 'Nama / Judul dokumen wajib diisi.',
                        'file_path.required'       => 'Berkas dokumen wajib diunggah.',
                    ]
                ];
            }
        }
        $validated = $r->validate(...$valid);
        try {
            $filePath = '';
            if ($data) {
                if ($r->file('file_path')) {
                    $filePath = $r->file('file_path')?->store('ppid_documents', 'public');
                    Storage::disk('public')->delete($data->file_path);
                } else {
                    $filePath = $validated['file_path'];
                }
                $isUpdate = $data->update([
                    'ppid_sub_kategori_id' => $validated['ppid_sub_kategori_id'],
                    'nama_dokumen'         => $validated['nama_dokumen'],
                    'file_path'            => $filePath,
                    'file_size'            => $r->file_size,
                    'download_count'       => 0,
                    'tanggal_terbit'       => $validated['tanggal_terbit'],
                    'is_published'         => $r->boolean('is_published', true),
                ]);
                if (!$isUpdate) throw new Exception("Anda Gagal Memperbarui Dokumen '$data->nama_dokumen'");
                return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Mengapdate Dokumen '$data->nama_dokumen'"]);
            }
            $file = $r->file('file_path');
            $filePath = $file->store('ppid_documents', 'public');
            $data = Ppid_documents::create([
                'ppid_sub_kategori_id' => $validated['ppid_sub_kategori_id'],
                'nama_dokumen'         => $validated['nama_dokumen'],
                'file_path'            => $filePath,
                'file_size'            => $r->file_size,
                'download_count'       => 0,
                'tanggal_terbit'       => $validated['tanggal_terbit'],
                'is_published'         => $r->boolean('is_published', true),
            ]);
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menambahkan Document Dengan Nama '$data->nama_dokumen'"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function downloadDocument(Request $r, $id)
    {
        try {
            $data = Ppid_documents::findOrFail($id);
            // dokumen yang tidak dipublikasikan hanya boleh diakses admin yang login
            if (!$data->is_published && !$r->user()) {
                throw new Exception('Dokumen Tidak Ditemukan');
            }
            if (!Storage::disk('public')->exists($data->file_path)) {
                throw new Exception('File Yang Ingin Di Download Tidak Di Temukan');
            }
            // ?lihat=1: dibuka di tab browser (tidak dihitung sebagai unduhan)
            if ($r->boolean('lihat')) {
                return response()->file(storage_path('app/public/' . $data->file_path), [
                    'Content-Type' => 'application/pdf',
                    'Content-Disposition' => 'inline; filename="' . Str::slug($data->nama_dokumen) . '.pdf"',
                ]);
            }
            $data->increment('download_count');
            return response()->download(
                storage_path('app/public/' . $data->file_path),
                $data->nama_dokumen . '.pdf'
            );
        } catch (Exception $e) {
            return abort(404, $e->getMessage());
        }
    }

    public function deleteSubKategori($id)
    {
        try {
            $data = Ppid_subkategori::with('ppid_document:id,ppid_sub_kategori_id,file_path')->find($id)
                ?? throw new Exception('SubKategori tidak ditemukan, mungkin sudah dihapus');
            $berkas = $data->ppid_document->pluck('file_path')->all();
            $delete = $data->delete();
            if (!$delete) throw new Exception("Anda Gagal Menghapus SubKategori $data->nama_sub_kategori");
            // dokumennya ikut terhapus oleh cascade di database; berkas PDF-nya dihapus di sini agar tidak tertinggal
            Storage::disk('public')->delete($berkas);
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menghapus SubKategori $data->nama_sub_kategori"]);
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

    public function deleteDokumen($id)
    {
        try {
            $data = Ppid_documents::find($id) ?? throw new Exception('Dokumen tidak ditemukan, mungkin sudah dihapus');
            $isDelete = $data->delete();
            if (!$isDelete) throw new Exception("Anda Gagal Menghapus Document '$data->nama_dokumen' ");
            // berkas baru dihapus setelah datanya pasti terhapus
            Storage::disk('public')->delete($data->file_path);
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menghapus Document '$data->nama_dokumen'"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }
}
