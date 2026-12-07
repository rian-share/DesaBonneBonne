import { useState } from "react";
import { usePage } from "@inertiajs/react";
import { CheckCircle2, ImagePlus } from "lucide-react";
import ErrorLabels from "../../../../components/errorLabels";
import LoadingSubmit from "../../../../components/loadingSubmit";
import format from "../../../../utils/format";
import useFormPotensi, { KATEGORI_POTENSI } from "../hooks/useFormPotensi";

const inputClass = "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white transition";
const labelClass = "block text-xs font-bold text-slate-500";

const FormPotensi = ({ setIsOpenForm, value }) => {
    const { data, setData, processing, errors, submit } = useFormPotensi(setIsOpenForm, value);
    const [preview, setPreview] = useState(value?.gambar ? `/storage/${value.gambar}` : null);
    // satu kategori = satu halaman potensi; kategori milik potensi lain tidak bisa dipilih lagi
    const kategoriTerpakai = (usePage().props.potensi ?? []).filter((p) => p.id !== value?.id).map((p) => p.kategori);

    return (
        <form
            onSubmit={submit}
            className="relative flex-1 min-h-0 flex flex-col bg-bg text-slate-800"
        >
            {processing && <LoadingSubmit />}
            {/* hanya area isian yang di-scroll, baris tombol tetap di bawah */}
            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin p-6 space-y-5">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label htmlFor="kategori" className={labelClass}>Kategori <span className="text-rose-500">*</span></label>
                        <select
                            id="kategori"
                            value={data.kategori}
                            onChange={(e) => {
                                const k = e.target.value;
                                // judul otomatis mengikuti kategori selama belum diubah manual
                                if (!data.judul || data.judul === `Potensi ${data.kategori}`) setData((d) => ({ ...d, kategori: k, judul: `Potensi ${k}` }));
                                else setData('kategori', k);
                            }}
                            className={`${inputClass} cursor-pointer`}
                        >
                            <option value="" disabled>Pilih kategori</option>
                            {KATEGORI_POTENSI.map((k) => (
                                <option key={k} value={k} disabled={kategoriTerpakai.includes(k)}>
                                    {k}{kategoriTerpakai.includes(k) ? ' (sudah ada)' : ''}
                                </option>
                            ))}
                        </select>
                        {errors.kategori && <ErrorLabels error={errors.kategori} />}
                    </div>

                    <div className="space-y-1.5">
                        <span className={labelClass}>Tampil di Beranda <span className="text-rose-500">*</span></span>
                        <div className="grid grid-cols-2 gap-2">
                            {[[true, 'Aktif'], [false, 'Nonaktif']].map(([nilai, label]) => (
                                <button
                                    key={label}
                                    type="button"
                                    aria-pressed={data.is_aktif === nilai}
                                    onClick={() => setData('is_aktif', nilai)}
                                    className={`py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${data.is_aktif === nilai
                                        ? nilai
                                            ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                                            : 'bg-amber-50 border-amber-500 text-amber-700'
                                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                                        }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                        {errors.is_aktif && <ErrorLabels error={errors.is_aktif} />}
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="judul" className={labelClass}>Judul <span className="text-rose-500">*</span></label>
                    <input
                        id="judul"
                        type="text"
                        value={data.judul}
                        onChange={(e) => setData('judul', e.target.value)}
                        placeholder="Contoh: Potensi Perikanan"
                        className={inputClass}
                    />
                    {errors.judul && <ErrorLabels error={errors.judul} />}
                </div>

                <div className="space-y-1.5">
                    <span className={labelClass}>Gambar Banner {!value && <span className="text-rose-500">*</span>}</span>
                    <input
                        id="gambar"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) => {
                            const file = e.target.files[0];
                            if (!file) return;
                            setData('gambar', file);
                            setPreview(format.fileToUrl(file));
                            e.target.value = '';
                        }}
                    />
                    <label
                        htmlFor="gambar"
                        className="h-44 rounded-2xl border-2 border-dashed border-stone-300 hover:border-primary/60 bg-white hover:bg-primary/5 grid place-items-center cursor-pointer transition overflow-hidden"
                    >
                        {preview
                            ? <img src={preview} alt="Pratinjau gambar" className="w-full h-full object-cover" />
                            : <span className="flex flex-col items-center gap-1.5 text-stone-400 text-xs font-semibold">
                                <ImagePlus className="w-6 h-6" />
                                Klik untuk memilih gambar (JPG/PNG/WEBP, maks. 2MB)
                            </span>}
                    </label>
                    {errors.gambar && <ErrorLabels error={errors.gambar} />}
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="ringkasan" className={labelClass}>Ringkasan <span className="text-rose-500">*</span></label>
                    <textarea
                        id="ringkasan"
                        rows={2}
                        maxLength={300}
                        value={data.ringkasan}
                        onChange={(e) => setData('ringkasan', e.target.value)}
                        placeholder="1-2 kalimat yang tampil di carousel beranda..."
                        className={`${inputClass} font-medium resize-y`}
                    />
                    <div className="flex justify-between gap-2">
                        {errors.ringkasan ? <ErrorLabels error={errors.ringkasan} /> : <span />}
                        <span className="text-[11px] font-semibold text-slate-400 tabular-nums">{data.ringkasan.length}/300</span>
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="isi_konten" className={labelClass}>Isi Lengkap <span className="text-rose-500">*</span></label>
                    <p className="text-[11px] text-slate-400">
                        Awali baris dengan <code className="px-1 rounded bg-slate-200 text-slate-600">##</code> untuk sub-judul, contoh: <code className="px-1 rounded bg-slate-200 text-slate-600">## A. Perikanan Budidaya</code>
                    </p>
                    <textarea
                        id="isi_konten"
                        rows={10}
                        value={data.isi_konten}
                        onChange={(e) => setData('isi_konten', e.target.value)}
                        placeholder={"## A. Perikanan Budidaya\nTulis penjelasan di sini...\n\n## B. Perikanan Tangkap\nTulis penjelasan di sini..."}
                        className={`${inputClass} font-medium resize-y`}
                    />
                    {errors.isi_konten && <ErrorLabels error={errors.isi_konten} />}
                </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-bg flex items-center justify-end gap-2 shrink-0">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    className="px-4 py-2.5 text-xs font-bold text-slate-600 bg-gray-300 hover:bg-slate-200 rounded-xl transition cursor-pointer"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={processing}
                    className="px-5 py-2.5 disabled:cursor-not-allowed text-xs font-bold text-white bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{processing ? 'Menyimpan...' : value ? 'Simpan Perubahan' : 'Simpan Potensi'}</span>
                </button>
            </div>
        </form>
    );
};
export default FormPotensi;
