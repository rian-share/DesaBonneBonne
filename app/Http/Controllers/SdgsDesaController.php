<?php

namespace App\Http\Controllers;

use App\Models\SdgsDesa;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class SdgsDesaController extends Controller
{
    public function showSdgsDesa()
    {
        return Inertia::render('admin/CMS/sdgs_desa', [
            'sdgsDesa' => Inertia::defer(fn() => SdgsDesa::query()
                ->orderBy('tahun')
                ->get(['id', 'tahun', 'skor_total', 'skor', 'tanggal_pemutakhiran'])),
            'tujuan' => SdgsDesa::TUJUAN,
        ]);
    }

    public function saveSdgsDesa(Request $r, ?SdgsDesa $sdgsDesa = null)
    {
        $skor = ['required', 'numeric', 'min:0', 'max:100', 'decimal:0,2'];
        $aturanTujuan = collect(SdgsDesa::TUJUAN)->mapWithKeys(fn($_, $no) => ["skor.$no" => $skor])->all();

        $validated = $r->validate([
            'tahun'                => ['required', 'integer', 'digits:4', Rule::unique('sdgs_desa', 'tahun')->ignore($sdgsDesa?->id)],
            'tanggal_pemutakhiran' => ['nullable', 'date'],
            'skor_total'           => $skor,
            'skor'                 => ['required', 'array'],
            ...$aturanTujuan,
        ], [
            'tahun.required'      => 'Tahun wajib diisi.',
            'tahun.digits'        => 'Tahun harus 4 digit.',
            'tahun.unique'        => 'Data SDGs Desa untuk tahun ini sudah ada.',
            'skor_total.required' => 'Skor total wajib diisi.',
            'skor_total.numeric'  => 'Skor harus berupa angka.',
            'skor_total.min'      => 'Skor tidak boleh negatif.',
            'skor_total.max'      => 'Skor maksimal 100.',
            'skor_total.decimal'  => 'Skor maksimal 2 angka di belakang koma.',
            'skor.*.required'     => 'Skor wajib diisi.',
            'skor.*.numeric'      => 'Skor harus berupa angka.',
            'skor.*.min'          => 'Skor tidak boleh negatif.',
            'skor.*.max'          => 'Skor maksimal 100.',
            'skor.*.decimal'      => 'Skor maksimal 2 angka di belakang koma.',
        ]);

        try {
            $data = $sdgsDesa ?? new SdgsDesa();
            $data->fill([
                ...$validated,
                // hanya 18 tujuan resmi yang disimpan, kunci lain dari form diabaikan
                'skor' => collect(SdgsDesa::TUJUAN)->mapWithKeys(fn($_, $no) => [$no => (float) $validated['skor'][$no]])->all(),
            ])->save();
            $aksi = $sdgsDesa ? 'diperbarui' : 'ditambahkan';
            return back()->with('flash', ['status' => true, 'message' => "SDGs Desa tahun $data->tahun berhasil $aksi."]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function deleteSdgsDesa(SdgsDesa $sdgsDesa)
    {
        try {
            $sdgsDesa->delete();
            return back()->with('flash', ['status' => true, 'message' => "SDGs Desa tahun $sdgsDesa->tahun berhasil dihapus."]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }
}
