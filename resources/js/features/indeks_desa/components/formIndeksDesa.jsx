import { CheckCircle2, Info } from 'lucide-react';
import ErrorLabels from '../../../components/errorLabels';
import LoadingSubmit from '../../../components/loadingSubmit';
import useFormIndeksDesa from '../hooks/useFormIndeksDesa';
import { formatAngka, gayaStatus, WARNA_DIMENSI } from '../utils/indeksDesa';

// min-w-0: input/date bawaan browser punya lebar minimum yang bisa mendorong keluar pembungkus
const kelasInput = 'min-w-0 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white transition';
const kelasLabel = 'block text-xs font-bold text-slate-500';

const FormIndeksDesa = ({ setIsOpenForm, value }) => {
    const { data, setData, setSkor, dimensi, nilai, terisi, jumlahSub, statusPreview, processing, errors, isDirty, submit } =
        useFormIndeksDesa(setIsOpenForm, value);

    return (
        // min-h-0 + flex-col: isi form yang di-scroll, footer tombol tetap menempel di bawah
        <form onSubmit={submit} className="relative flex-1 min-h-0 flex flex-col bg-bg text-slate-800">
            {processing && <LoadingSubmit />}

            <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden scrollbar-thin p-4 sm:p-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="min-w-0 space-y-1.5">
                        <label htmlFor="tahun" className={kelasLabel}>Tahun <span className="text-rose-500">*</span></label>
                        <input id="tahun" type="number" min="2000" max="2100" value={data.tahun}
                            onChange={e => setData('tahun', e.target.value)} className={`${kelasInput} w-full`} />
                        {errors.tahun && <ErrorLabels error={errors.tahun} />}
                    </div>
                    <div className="min-w-0 space-y-1.5">
                        <label htmlFor="tanggal_pemutakhiran" className={kelasLabel}>Tanggal Pemutakhiran</label>
                        <input id="tanggal_pemutakhiran" type="date" value={data.tanggal_pemutakhiran ?? ''}
                            onChange={e => setData('tanggal_pemutakhiran', e.target.value)} className={`${kelasInput} w-full`} />
                        {errors.tanggal_pemutakhiran && <ErrorLabels error={errors.tanggal_pemutakhiran} />}
                    </div>
                </div>

                <div className="space-y-3">
                    <div>
                        <p className="text-sm font-black text-slate-800">Skor per Sub-dimensi</p>
                        <p className="flex items-start gap-1.5 text-[11px] text-slate-500 mt-1">
                            <Info className="w-3.5 h-3.5 shrink-0 mt-px" />
                            <span>
                                Skor maksimal mengikuti Lampiran Permendesa PDTT No. 9 Tahun 2024. Nilai indeks dan status
                                dihitung otomatis: total skor ÷ total skor maksimal × 100.
                            </span>
                        </p>
                    </div>
                    {errors.skor && <ErrorLabels error={errors.skor} />}

                    {dimensi.map((d, di) => (
                        // bukan fieldset/legend: legend bawaan browser menumpang di garis border sehingga keluar kotak
                        <div key={d.id} role="group" aria-labelledby={`dimensi-${d.id}`}
                            className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 space-y-2.5">
                            <h3 id={`dimensi-${d.id}`} className="flex items-center gap-2 pb-2 border-b border-slate-100 text-xs font-black text-slate-700">
                                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: WARNA_DIMENSI[di] }} />
                                <span className="min-w-0">{d.nama}</span>
                            </h3>
                            {d.sub_dimensi.map(s => (
                                <div key={s.id} className="space-y-1">
                                    <div className="flex items-center justify-between gap-3">
                                        <label htmlFor={`skor-${s.id}`} className="min-w-0 text-xs font-semibold text-slate-600 leading-snug">
                                            {s.nama}
                                        </label>
                                        <div className="flex items-center gap-1.5 shrink-0">
                                            <input id={`skor-${s.id}`} type="number" inputMode="numeric" min="0" max={s.skor_maks_default}
                                                placeholder="0" value={data.skor[s.id] ?? ''} onChange={e => setSkor(s.id, e.target.value)}
                                                className={`${kelasInput} w-20 text-right`} />
                                            <span className="w-10 text-xs font-bold text-slate-400 tabular-nums">/ {s.skor_maks_default}</span>
                                        </div>
                                    </div>
                                    {errors[`skor.${s.id}`] && <ErrorLabels error={errors[`skor.${s.id}`]} />}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <div className="shrink-0 border-t border-slate-200 bg-white px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0 text-xs text-slate-500" aria-live="polite">
                    <p>
                        Nilai indeks: <b className="text-base font-black text-slate-900 tabular-nums">{formatAngka(nilai)}</b>
                        {statusPreview && (
                            <span className={`ml-2 px-2.5 py-0.5 rounded-full font-black ring-1 whitespace-nowrap ${gayaStatus(statusPreview.peringkat)}`}>
                                Desa {statusPreview.nama}
                            </span>
                        )}
                    </p>
                    {terisi < jumlahSub && <p className="mt-0.5">{terisi} dari {jumlahSub} sub-dimensi terisi</p>}
                </div>
                <div className="flex items-center justify-end gap-2 shrink-0">
                    <button type="button" onClick={() => setIsOpenForm(false)}
                        className="px-4 py-2.5 text-xs font-bold text-slate-600 bg-gray-300 hover:bg-slate-200 rounded-xl transition cursor-pointer">
                        Batal
                    </button>
                    <button type="submit" disabled={processing || (value && !isDirty)}
                        className="px-5 py-2.5 text-xs font-bold text-white bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                        <CheckCircle2 className="w-4 h-4" />
                        {processing ? 'Menyimpan...' : value ? 'Simpan Perubahan' : 'Simpan Data'}
                    </button>
                </div>
            </div>
        </form>
    );
};

export default FormIndeksDesa;
