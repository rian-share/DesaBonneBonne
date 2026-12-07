<?php

namespace App\Http\Controllers;

use App\Models\IndeksDesa;
use App\Models\IndeksDimensi;
use App\Models\IndeksStatus;
use App\Models\IndeksSubDimensi;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class IndeksDesaController extends Controller
{
    public function showIndeksDesa()
    {
        return Inertia::render('admin/CMS/indeks_desa', [
            'indeksDesa' => Inertia::defer(fn() => IndeksDesa::denganSkor()),
            'dimensi' => Inertia::defer(fn() => IndeksDimensi::query()->with('subDimensi')->orderBy('urutan')->get()),
            'status' => Inertia::defer(fn() => IndeksStatus::query()->orderBy('peringkat')->get()),
        ]);
    }

    public function saveIndeksDesa(Request $r, ?IndeksDesa $indeksDesa = null)
    {
        // skor maks diambil dari master resmi, bukan dari form, agar tidak bisa diubah dari browser
        $maks = IndeksSubDimensi::query()->pluck('skor_maks_default', 'id');
        if ($maks->isEmpty()) {
            throw ValidationException::withMessages(['skor' => 'Data master sub-dimensi belum tersedia.']);
        }

        // skor dikirim sebagai { sub_dimensi_id: skor }, tiap sub-dimensi wajib & tidak boleh melebihi maksnya
        $aturanSkor = $maks->mapWithKeys(fn($m, $id) => ["skor.$id" => ['required', 'integer', 'min:0', "max:$m"]])->all();

        $validated = $r->validate([
            'tahun'                => ['required', 'integer', 'digits:4', Rule::unique('indeks_desa', 'tahun')->ignore($indeksDesa?->id)],
            'tanggal_pemutakhiran' => ['nullable', 'date'],
            'skor'                 => ['required', 'array'],
            ...$aturanSkor,
        ], [
            'tahun.required'   => 'Tahun wajib diisi.',
            'tahun.digits'     => 'Tahun harus 4 digit.',
            'tahun.unique'     => 'Data Indeks Desa untuk tahun ini sudah ada.',
            'skor.*.required'  => 'Skor wajib diisi.',
            'skor.*.integer'   => 'Skor harus bilangan bulat.',
            'skor.*.min'       => 'Skor tidak boleh negatif.',
            'skor.*.max'       => 'Skor maksimal :max.',
        ]);

        $totalSkor = $maks->keys()->sum(fn($id) => (int) $validated['skor'][$id]);
        $nilai = IndeksDesa::hitungNilai($totalSkor, $maks->sum());

        $status = IndeksStatus::untukNilai($nilai);
        if (!$status) {
            throw ValidationException::withMessages(['skor' => "Nilai indeks $nilai tidak masuk rentang status mana pun."]);
        }

        try {
            $indeks = DB::transaction(function () use ($validated, $maks, $nilai, $status, $indeksDesa) {
                $indeks = $indeksDesa ?? new IndeksDesa();
                $indeks->fill([
                    ...collect($validated)->except('skor')->all(),
                    'nilai_indeks' => $nilai,
                    'status_id' => $status->id,
                ])->save();
                $indeks->subDimensi()->sync(
                    $maks->mapWithKeys(fn($m, $id) => [
                        $id => ['skor' => (int) $validated['skor'][$id], 'skor_maks' => $m],
                    ])
                );
                return $indeks;
            });
            $aksi = $indeksDesa ? 'diperbarui' : 'ditambahkan';
            return back()->with('flash', ['status' => true, 'message' => "Indeks Desa tahun $indeks->tahun berhasil $aksi (nilai $nilai, status $status->nama)."]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function deleteIndeksDesa(IndeksDesa $indeksDesa)
    {
        try {
            // skor per sub-dimensi ikut terhapus lewat cascadeOnDelete
            $indeksDesa->delete();
            return back()->with('flash', ['status' => true, 'message' => "Indeks Desa tahun $indeksDesa->tahun berhasil dihapus."]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }
}
