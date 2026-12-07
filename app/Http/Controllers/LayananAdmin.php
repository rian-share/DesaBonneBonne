<?php

namespace App\Http\Controllers;

use Exception;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Penduduk;
use App\Models\PendudukMutations;
use App\Models\Bansos_Programs;
use App\Models\PenerimaBansos;
use Illuminate\Support\Facades\Log;
use App\Models\StuntingGizi;
use App\Services\whoZscors;
use Illuminate\Validation\Rule;

class LayananAdmin extends Controller
{
    public function showKependudukan(Request $r)
    {
        $searchPenerima = $r->search_penerima_bansos;
        $searchPosyandu = $r->searchPosyandu;

        $penduduk = null;
        if (!empty($searchPenerima) || !empty($searchPosyandu)) {
            $penduduk = Penduduk::query()
                ->where(function ($q) use ($searchPenerima, $searchPosyandu) {
                    if (!empty($searchPenerima)) {
                        $q->where('nik', 'like', "%{$searchPenerima}%")
                            ->orWhere('nama_lengkap', 'like', "%{$searchPenerima}%");
                    }

                    if (!empty($searchPosyandu)) {
                        $q->orWhere('nama_lengkap', 'like', "%{$searchPosyandu}%");
                    }
                })
                ->first();
            // dd($searchPosyandu);
        }

        $getStunting = function () use ($r, $penduduk) {
            return StuntingGizi::query()
                ->with('penduduk')
                ->when(
                    $r->searchPosyandu,
                    fn($query) => $query->where('penduduk_id', $penduduk?->id)
                        ->orWhere('status_stunting', $r->searchPosyandu)
                )
                ->paginate(10)
                ->withQueryString();
        };
        return Inertia::render('admin/Layanan/Kependudukan/Kependudukan', [
            'allKependudukan' => Inertia::defer(fn() => Penduduk::all()),
            'kependudukan' => Inertia::defer(fn() => Penduduk::query()
                ->when($r->search, function ($query, $search) {
                    $query->where('nama_lengkap', 'like', "%{$search}%")
                        ->orWhere('nik', 'like', "%{$search}%");
                })
                ->when($r->tabfilter, fn($query, $filter) => $query
                    ->where('status_mutasi', $filter))
                ->latest()
                ->paginate(10)
                ->withQueryString()),
            'programs' => Inertia::defer(fn() => Bansos_Programs::with('penerima_bansos')->get()),
            // KK Terdaftar memakai rekap yang sama dengan infografis publik; tidak ikut filter/paginasi tabel
            'ringkasanBansos' => Inertia::defer(function () {
                $rekap = Bansos_Programs::rekapPublik();
                if (!$rekap) return null;
                return [
                    ...\Illuminate\Support\Arr::only($rekap, ['tahun', 'total_kk', 'kk_penerima', 'total_penerima']),
                    'program' => $rekap['program']->count(),
                    'menunggu' => PenerimaBansos::query()
                        ->whereIn('status_penerima', ['Usulan', 'Layak'])
                        ->whereHas('bansos_program', fn($q) => $q->where('tahun', $rekap['tahun']))
                        ->count(),
                ];
            }),
            'penerima_bansos' => Inertia::defer(fn() => PenerimaBansos::query()
                ->with(['bansos_program', 'penduduk'])
                ->when($r->penerima_bansos_filter, fn($query, $filter) => $query->where('bansos_program_id', $filter))
                ->when($r->search_penerima_bansos, fn($query) => $query->where('penduduk_id', $penduduk->id ?? ''))
                ->latest()
                ->paginate(10)
                ->withQueryString()),
            'allPenerimaBansos' => Inertia::defer(fn() => PenerimaBansos::all()),
            'stunting' => $r->filled('searchPosyandu') ? $getStunting() : Inertia::defer(fn() => $getStunting())
        ]);
    }

    public function addKependudukan(Request $r)
    {
        $value =  $r->validate([
            'nik' => 'required|min:16|max:16',
            'no_kk' => 'required|numeric',
            'nama_lengkap' => 'required|string|',
            'jenis_kelamin' => 'required',
            'status_pernikahan' => 'required',
            'agama' => 'required',
            'tempat_lahir' => 'required|string',
            'tanggal_lahir' => 'date|required',
            'pekerjaan' => 'required|string',
            'rt_rw' => 'required',
            'status_penduduk' => 'required',
            'status_mutasi' => 'required',
            'alamat' => 'required',
            'dusun' => ['required',Rule::in([
                    'Bonne-Bonne',
                    'Massanra',
                    'Pullipe',
                    'Lampa',
                ]),]
        ]);
        try {
            if ($r->id) {
                $data = Penduduk::query()->where('id', $r->id)->first();
                if ($data) {
                    $status = $data->update($value);
                    if (!$status) throw new Exception('Anda Gagal Memeperbarui Data Penduduk');
                    return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Memperbarui Data Penduduk']);
                }
            }
            $status = Penduduk::create($value);
            if (!$status) throw new Exception('Anda gagal Menambahkan Penduduk!');
            return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Menambahkan Data']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function predictiveNikNameMutasi(Request $r)
    {
        // dd($r->search);
        if (!$r->filled('search')) {
            return back()->with('predictive_mutasi', []);
        }
        $data = Penduduk::where(function ($q) use ($r) {
            $q->where('nik', 'like', "%{$r->search}%");
        })
            ->limit(10)
            ->pluck('nik');
        return back()->with('predictive_mutasi', $data);
    }

    public function updatemMutasi(Request $r)
    {
        $r->validate([
            'status_mutasi' => 'required',
            'nik' => 'required|min:16',
            'alasan' => 'required'
        ]);
        try {
            $penduduk = Penduduk::where('nik', $r->nik)->first();
            if (!$penduduk) throw new Exception('Tidak Ada Nik Penduduk Yang Cocok Untuk Di Mutasi');
            Penduduk::where('nik', $r->nik)->update([
                'status_mutasi' => $r->status_mutasi
            ]);
            PendudukMutations::create([
                'penduduk_id' => $penduduk->id,
                'jenis_mutasi' => $r->status_mutasi,
                'alasan' => $r->alasan,
                'tanggal_mutasi' => now()
            ]);

            return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Memperbarui Mutasi Data']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function hapusKependudukan($id)
    {
        try {
            $status = Penduduk::where('id', $id)->delete();
            if ($status > 0) return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Mengahapus Data Kependudukan']);
            throw new Exception('Anda Gagal Menambahkan Data');
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function addPrograms(Request $r)
    {
        $value = $r->validate([
            'nama_program' => 'required',
            'sumber_dana' => 'required',
            'tahun' => 'required',
            'kuota' => 'nullable'
        ]);
        try {
            if (Bansos_Programs::where('nama_program', $r->nama_program)->exists()) throw new Exception('Program Yang Ingin Anda Tambahkan Sudah Ada');
            $user = Bansos_Programs::create($value);
            if (!$user) throw new Exception('Anda Gagal Menambah Program Baru');
            return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Menambahkan Program Baru']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function addUsulan(Request $r)
    {
        $validated = $r->validate([
            'bansos_program_id' => 'required|exists:bansos_programs,id',
            'nik'               => 'required|string|exists:penduduks,nik',
            'skor_kelayakan'    => 'nullable|integer|min:0|max:100',
            'alasan_usulan'     => 'nullable|string|max:1000',
        ], [
            'bansos_program_id.required' => 'Program bansos wajib dipilih.',
            'bansos_program_id.exists'   => 'Program bansos tidak ditemukan.',
            'nik.required'               => 'NIK Kepala Keluarga wajib diisi.',
            'nik.exists'                 => 'NIK tidak terdaftar dalam data penduduk desa.',
            'skor_kelayakan.integer'     => 'Skor kelayakan harus berupa angka.',
            'skor_kelayakan.max'         => 'Skor kelayakan maksimal 100.',
        ]);

        try {

            $penduduk = Penduduk::where('nik', $validated['nik'])->firstOrFail();



            $isUpdate = PenerimaBansos::query()->where('id', $r->id)->exists();
            if ($isUpdate) {
                $isSuccess = PenerimaBansos::query()->where('id', $r->id)->update([
                    'bansos_program_id' => $validated['bansos_program_id'],
                    'penduduk_id'       => $penduduk->id,
                    'skor_kelayakan'    => $validated['skor_kelayakan'] ?? null,
                    'alasan_usulan'     => $validated['alasan_usulan'] ?? null,
                ]);
                if (!$isSuccess) throw new Exception('Anda Gagal Memperbarui Data');
                return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Mempebarui Data']);
            }

            $isAlreadyRegistered = PenerimaBansos::where('bansos_program_id', $validated['bansos_program_id'])
                ->where('penduduk_id', $penduduk->id)
                ->exists();

            if ($isAlreadyRegistered) {
                return back()->withErrors([
                    'nik' => 'Warga dengan NIK ini sudah diusulkan / terdaftar pada program bansos ini.'
                ]);
            }
            $status =  PenerimaBansos::create([
                'bansos_program_id' => $validated['bansos_program_id'],
                'penduduk_id'       => $penduduk->id,
                'skor_kelayakan'    => $validated['skor_kelayakan'] ?? null,
                'alasan_usulan'     => $validated['alasan_usulan'] ?? null,
                'status_penerima'   => 'Usulan',
            ]);

            if (!$status) throw new Exception('Anda gagal menambahkan usulan bansos');

            return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Menambahkan Usulan Bansos Yang Baru']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function changePenetapan(Request $r)
    {
        try {
            $status = PenerimaBansos::query()
                ->where('id', $r->id)
                ->update([
                    'status_penerima' => $r->penetapan
                ]);
            if (!$status) throw new Exception('Anda Gagal Memperbarui Penetapan Menjadi ' . $r->penetapan);
            return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Memperbarui Penetapan Menjadi ' . $r->penetapan]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function deletePenerimaBansos($id)
    {
        try {
            $penerima = PenerimaBansos::query()->find($id);
            $isDelete = $penerima->delete();
            if (!$isDelete) throw new Exception('Anda Gagal Mengahapus Data Penerima Bansos');
            return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Menghapus Data Penerima Bansos']);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function addStuntingGizi(Request $r, whoZscors $who)
    {
        $data = $r->validate([
            'nik' => 'required|exists:penduduks,nik',
            'tanggal_pemeriksaan' => 'required|date',
            'usia_bulan' => 'required|numeric',
            'berat_badan' => 'required|numeric',
            'tinggi_badan' => 'required|numeric',
            'lingkar_kepala' => 'required|numeric',
        ], [
            'nik.required' => 'NIK balita wajib diisi.',
            'nik.exists' => 'NIK tidak ditemukan di data penduduk.',
            'tanggal_pemeriksaan.required' => 'Tanggal pemeriksaan wajib diisi.',
            'tanggal_pemeriksaan.date' => 'Format tanggal pemeriksaan tidak valid.',
            'usia_bulan.required' => 'Usia dalam bulan wajib diisi.',
            'usia_bulan.numeric' => 'Usia harus berupa angka.',
            'berat_badan.required' => 'Berat badan wajib diisi.',
            'berat_badan.numeric' => 'Berat badan harus berupa angka.',
            'tinggi_badan.required' => 'Tinggi badan wajib diisi.',
            'tinggi_badan.numeric' => 'Tinggi badan harus berupa angka.',
            'lingkar_kepala.numeric' => 'Lingkar kepala harus berupa angka.',
        ]);

        try {
            unset($data['nik']);
            $penduduk = Penduduk::query()->where('nik', $r->nik)->first();

            $zScorsTBU = $who->calculateTBU($r->tinggi_badan, $r->usia_bulan, $penduduk->jenis_kelamin);
            $zScorsBBU = $who->calculateBBU($r->berat_badan, $r->usia_bulan, $penduduk->jenis_kelamin);
            $statusStunting = $who->getStatusStunting($zScorsTBU);
            $statusGizi = $who->getStatusGizi($zScorsBBU);
            if ($r->id) {
                $isUpdate = StuntingGizi::query()->where('id', $r->id)->first();
                if ($isUpdate) {
                    $status = $isUpdate->update([
                        ...$data,
                        'zscore_tb_u' => $zScorsTBU,
                        'zscore_bb_u' => $zScorsBBU,
                        'status_stunting' => $statusStunting,
                        'status_gizi' => $statusGizi,
                        'is_pmt' => $r->is_pmt
                    ]);
                    if (!$status) throw new Exception('Anda Gagal Memperbarui Data Posyandu');
                    return back()->with('flash', ['status' => true, 'message' => 'Anda Berhasil Memperbarui Data Posyandu']);
                }
            }
            $status = StuntingGizi::query()->create([
                ...$data,
                'penduduk_id' => $penduduk->id,
                'zscore_tb_u' => $zScorsTBU,
                'zscore_bb_u' => $zScorsBBU,
                'status_stunting' => $statusStunting,
                'status_gizi' => $statusGizi,
                'is_pmt' => $r->is_pmt
            ]);
            if (!$status) return new Exception('Anda Gagal Menambahka Data Posyandu Baru');
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menambahkan Data Posyandu Untuk nama $penduduk->nama_lengkap"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function deleteDataPosyandu($id)
    {
        try {
            $data = StuntingGizi::query()->with('penduduk')->where('id', $id)->first();
            $isDelete = $data->delete();
            if (!$isDelete) throw new Exception("Anda Gagal Menghapus Data Posyandu Milik {$data->penduduk->nama_lengkap}");
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menghapus Data Posyandu Milik {$data->penduduk->nama_lengkap}"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }
}
