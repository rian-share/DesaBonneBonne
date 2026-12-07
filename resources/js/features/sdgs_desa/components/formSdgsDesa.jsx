import { CheckCircle2, Info } from 'lucide-react';
import ErrorLabels from '../../../components/errorLabels';
import LoadingSubmit from '../../../components/loadingSubmit';
import useFormSdgsDesa from '../hooks/useFormSdgsDesa';
import { formatAngka } from '../../indeks_desa/utils/indeksDesa';
import { gambarTujuan } from '../utils/sdgsDesa';

// gaya input sama dengan form Indeks Desa
const kelasInput = 'min-w-0 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white transition';
const kelasLabel = 'block text-xs font-bold text-slate-500';

const FormSdgsDesa = ({ setIsOpenForm, value }) => {
    const { data, setData, setSkor, tujuan, rataRata, terisi, jumlahTujuan, processing, errors, isDirty, submit } =
        useFormSdgsDesa(setIsOpenForm, value);

    return (
        <form onSubmit={submit} className="relative flex-1 min-h-0 flex flex-col bg-bg text-slate-800">
            {processing && <LoadingSubmit />}

            <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden scrollbar-thin p-4 sm:p-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="min-w-0 space-y-1.5">
                        <label htmlFor="tahun" className={kelasLabel}>Tahun <span className="text-rose-500">*</span></label>
                        <input id="tahun" type="number" min="2000" max="2100" value={data.tahun}
                            onChange={(e) => setData('tahun', e.target.value)} className={`${kelasInput} w-full`} />
                        {errors.tahun && <ErrorLabels error={errors.tahun} />}
                    </div>
                    <div className="min-w-0 space-y-1.5">
                        <label htmlFor="tanggal_pemutakhiran" className={kelasLabel}>Tanggal Pemutakhiran</label>
                        <input id="tanggal_pemutakhiran" type="date" value={data.tanggal_pemutakhiran ?? ''}
                            onChange={(e) => setData('tanggal_pemutakhiran', e.target.value)} className={`${kelasInput} w-full`} />
                        {errors.tanggal_pemutakhiran && <ErrorLabels error={errors.tanggal_pemutakhiran} />}
                    </div>
                </div>

                <div className="rounded-2xl border border-primary/20 bg-white p-3 sm:p-4 space-y-2">
                    <div className="flex items-center justify-between gap-3">
                        <label htmlFor="skor_total" className="text-sm font-black text-slate-800">
                            Skor Total SDGs Desa <span className="text-rose-500">*</span>
                        </label>
                        <input id="skor_total" type="number" inputMode="decimal" min="0" max="100" step="0.01" placeholder="0,00"
                            value={data.skor_total} onChange={(e) => setData('skor_total', e.target.value)}
                            className={`${kelasInput} w-28 text-right`} />
                    </div>
                    {errors.skor_total && <ErrorLabels error={errors.skor_total} />}
                    <p className="flex items-start gap-1.5 text-[11px] text-slate-500">
                        <Info className="w-3.5 h-3.5 shrink-0 mt-px" />
                        <span>
                            Salin persis dari dashboard SDGs Desa Kemendesa. Sebagai pembanding, rata-rata {terisi} tujuan yang
                            sudah diisi: <b className="text-slate-700 tabular-nums">{formatAngka(rataRata)}</b>
                            {terisi > 0 && (
                                <button type="button" onClick={() => setData('skor_total', (Math.round(rataRata * 100) / 100).toString())}
                                    className="ml-1.5 font-bold text-primary underline-offset-2 hover:underline cursor-pointer">
                                    Pakai angka ini
                                </button>
                            )}
                        </span>
                    </p>
                </div>

                <div className="space-y-3">
                    <div>
                        <p className="text-sm font-black text-slate-800">Skor per Tujuan</p>
                        <p className="text-[11px] text-slate-500 mt-1">Skor 0–100, maksimal 2 angka di belakang koma.</p>
                    </div>
                    {errors.skor && <ErrorLabels error={errors.skor} />}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {Object.entries(tujuan).map(([no, nama]) => (
                            <div key={no} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-2.5 space-y-1">
                                <div className="flex items-center gap-2.5">
                                    <img src={gambarTujuan(no)} alt="" className="w-10 h-10 rounded-lg object-cover shrink-0" />
                                    <label htmlFor={`skor-${no}`} className="min-w-0 flex-1 text-xs font-semibold text-slate-600 leading-snug">
                                        <span className="block text-[10px] font-black text-slate-400">TUJUAN {no}</span>
                                        {nama}
                                    </label>
                                    <input id={`skor-${no}`} type="number" inputMode="decimal" min="0" max="100" step="0.01" placeholder="0"
                                        value={data.skor[no] ?? ''} onChange={(e) => setSkor(no, e.target.value)}
                                        className={`${kelasInput} w-20 shrink-0 text-right`} />
                                </div>
                                {errors[`skor.${no}`] && <ErrorLabels error={errors[`skor.${no}`]} />}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="shrink-0 border-t border-slate-200 bg-white px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-slate-500" aria-live="polite">
                    {terisi} dari {jumlahTujuan} tujuan terisi
                </p>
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

export default FormSdgsDesa;
