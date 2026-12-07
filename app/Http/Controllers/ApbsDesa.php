<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Apbs_Kelompok;
use App\Models\Apbs_Items;
use Exception;
use Nette\Schema\ValidationException;
use SebastianBergmann\CodeCoverage\Report\Thresholds;
use Symfony\Component\HttpKernel\Event\ExceptionEvent;

class ApbsDesa extends Controller
{
    public function showApbsDesa(Request $r)
    {
        $pencarianTahun = $r->search;
        if (!$pencarianTahun) {
            $tahunSekarang = date('Y');
            $isStatus = Apbs_Kelompok::query()
                ->where('tahun_anggaran', $tahunSekarang)
                ->exists();
            if (!$isStatus) {
                $pencarianTahun = Apbs_Kelompok::query()->max('tahun_anggaran');
            } else {
                $pencarianTahun = Apbs_Kelompok::query()
                    ->where('tahun_anggaran', $tahunSekarang)
                    ->value('tahun_anggaran');
            }
        }
        return Inertia::render('admin/Layanan/apbsDesa', [
            'apbsKelompok' => Inertia::defer(fn() => Apbs_Kelompok::query()
                ->with('items')
                ->where('tahun_anggaran', $pencarianTahun)
                ->get()),
            'tahun_anggaran' => Inertia::defer(fn() => Apbs_Kelompok::query()
                ->pluck('tahun_anggaran'))
        ]);
    }

    public function addKelompok(Request $r)
    {
        $validated = $r->validate([
            'tahun_anggaran' => ['required', 'integer', 'digits:4'],
            'jenis'          => ['required', 'in:Pendapatan,Belanja,Pembiayaan'],
            'nama_kelompok'  => ['required', 'string', 'max:150'],
        ], [
            'tahun_anggaran.required' => 'Tahun anggaran wajib diisi.',
            'jenis.required'          => 'Pilih jenis kelompok anggaran.',
            'jenis.in'                => 'Jenis kelompok anggaran tidak valid.',
            'nama_kelompok.required'  => 'Nama kelompok APBDes wajib diisi.',
            'nama_kelompok.max'       => 'Nama kelompok maksimal 150 karakter.',
        ]);

        try {
            if ($r->id) {
                $data = Apbs_Kelompok::query()->where('id', $r->id)->first();
                $status = $data->update($validated);
                if (!$status) throw new Exception("Anda Gagal Mengapdate Data $data->nama_kelompok");
                return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Mengapdate Kelom $data->nama_kelompok"]);
            }
            $data = Apbs_Kelompok::where('tahun_anggaran', $validated['tahun_anggaran'])
                ->where('jenis', $validated['jenis'])
                ->where('nama_kelompok', $validated['nama_kelompok'])
                ->first();
            if ($data) {
                throw new Exception("Kelompok APBDes '$validated[nama_kelompok]' untuk tahun $validated[tahun_anggaran] sudah ada.");
            }
            $kelompok = Apbs_Kelompok::create($validated);
            return back()->with('flash', ['status' => true, 'message' => "Kelompok APBDes '$kelompok->nama_kelompok' berhasil ditambahkan."]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function deleteKelompok($id)
    {
        try {
            $data = Apbs_Kelompok::query()->where('id', $id)->first();
            $status = $data->delete();
            if (!$status) throw new Exception("Anda Gagal Menghapus Data Kelompok $data->nama_kelompok");
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menghapus Data Kelompok $data->nama_kelompok"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function addUraian(Request $r)
    {
        $validated = $r->validate([
            'kelompok_id'  => ['required', 'exists:apbdes_kelompoks,id'],
            'uraian'       => ['required', 'string', 'max:200'],
            'anggaran'     => ['required', 'numeric', 'min:0'],
            'is_published' => ['nullable', 'boolean'],
        ], [
            'kelompok_id.required' => 'Kelompok anggaran wajib dipilih.',
            'uraian.required'      => 'Uraian rincian kegiatan wajib diisi.',
            'anggaran.required'    => 'Nominal anggaran wajib diisi.',
            'anggaran.numeric'     => 'Nominal anggaran harus berupa angka.',
        ]);

        try {
            $targetKelompok = Apbs_Kelompok::findOrFail($validated['kelompok_id']);
            if ($targetKelompok->jenis === 'Belanja') {
                $this->validateBatasAnggaranBelanja(
                    $targetKelompok->tahun_anggaran,
                    (float) $validated['anggaran'],
                    $r->id ?? null
                );
            }
            $validated['is_published'] = $r->boolean('is_published', true);
            if ($r->id) {
                $data = Apbs_Items::query()->where('id', $r->id)->first();
                $status = $data->update($validated);
                if (!$status) throw new Exception("Anda Gagal Mengapdate Rincian '$data->uraian'");
                return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Mengapdate Uraian '$data->uraian' "]);
            }
            Apbs_Items::query()->create($validated);
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menambahkan Urai Untuk Kelompol $targetKelompok->nama_kelompok"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function deleteUraian($id)
    {
        try {
            $data = Apbs_Items::query()->where('id', $id)->first();
            $status = $data->delete();
            if (!$status) throw new Exception("Anda Gagal Menghapus Uraian '$data->uraian'");
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menghapus Uraian '$data->uraian'"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    private function validateBatasAnggaranBelanja(int $tahunAnggaran, float $nominalBelanjaBaru, ?int $currentItemId = null): void
    {
        $totalPendapatan = Apbs_Items::whereHas('kelompok', function ($query) use ($tahunAnggaran) {
            $query->where('tahun_anggaran', $tahunAnggaran)
                ->where('jenis', 'Pendapatan');
        })->sum('anggaran');

        $totalPembiayaanPenerimaan = Apbs_Items::query()->whereHas('kelompok', function ($query) use ($tahunAnggaran) {
            $query->where('tahun_anggaran', $tahunAnggaran)
                ->where('jenis', 'Pembiayaan')
                ->where('nama_kelompok', 'NOT LIKE', '%pengeluaran%');
        })->sum('anggaran');

        $totalDayaFasilitasBelanja = $totalPendapatan + $totalPembiayaanPenerimaan;

        $queryBelanjaExisting = Apbs_Items::whereHas('kelompok', function ($query) use ($tahunAnggaran) {
            $query->where('tahun_anggaran', $tahunAnggaran)
                ->where('jenis', 'Belanja');
        });

        $queryPengeluaranPembiayaan = Apbs_Items::whereHas('kelompok', function ($query) use ($tahunAnggaran) {
            $query->where('tahun_anggaran', $tahunAnggaran)
                ->where('jenis', 'Pembiayaan')
                ->where('nama_kelompok', 'LIKE', '%pengeluaran%');
        });

        if ($currentItemId) {
            $queryBelanjaExisting->where('id', '!=', $currentItemId);
            $queryPengeluaranPembiayaan->where('id', '!=', $currentItemId);
        }

        $totalBebanKasExisting = $queryBelanjaExisting->sum('anggaran') + $queryPengeluaranPembiayaan->sum('anggaran');
        $proyeksiTotalBeban = $totalBebanKasExisting + $nominalBelanjaBaru;

        if ($proyeksiTotalBeban > $totalDayaFasilitasBelanja) {
            $sisaBatasAnggaran = max(0, $totalDayaFasilitasBelanja - $totalBebanKasExisting);

            throw new Exception(
                sprintf(
                    'Total pengeluaran (Rp %s) melebihi kapasitas penerimaan kas desa TA %s (Pendapatan + SILPA: Rp %s). Sisa batas anggaran tersisa: Rp %s',
                    number_format($proyeksiTotalBeban, 0, ',', '.'),
                    $tahunAnggaran,
                    number_format($totalDayaFasilitasBelanja, 0, ',', '.'),
                    number_format($sisaBatasAnggaran, 0, ',', '.')
                )
            );
        }
    }
}
