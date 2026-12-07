import { useState } from "react";
import { usePage } from "@inertiajs/react";
import { CheckCircle2, ImagePlus } from "lucide-react";
import ErrorLabels from "../../../../components/errorLabels";
import LoadingSubmit from "../../../../components/loadingSubmit";
import format from "../../../../utils/format";
import useFormArtikel from "../hooks/useFormArtikel";

const inputClass = "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white transition";
const labelClass = "block text-xs font-bold text-slate-500";

const FormArtikel = ({ setIsOpenForm, value }) => {
    const { data, setData, processing, errors, submit } = useFormArtikel(setIsOpenForm, value);
    const kategoriList = usePage().props.kategori_artikel ?? [];
    const [preview, setPreview] = useState(value?.gambar_utama ? `/storage/${value.gambar_utama}` : null);

    return (
        <form
            onSubmit={submit}
            className="relative flex-1 min-h-0 flex flex-col bg-bg text-slate-800"
        >
            {processing && <LoadingSubmit />}
            {/* hanya area isian yang di-scroll, baris tombol tetap di bawah */}
            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin p-6 space-y-5">

                <div className="space-y-1.5">
                    <label htmlFor="judul" className={labelClass}>Judul Artikel <span className="text-rose-500">*</span></label>
                    <input
                        id="judul"
                        type="text"
                        value={data.judul}
                        onChange={(e) => setData('judul', e.target.value)}
                        placeholder="Contoh: Musrenbangdesa Tahun 2026 Berjalan Lancar"
                        className={inputClass}
                    />
                    {errors.judul && <ErrorLabels error={errors.judul} />}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label htmlFor="kategori" className={labelClass}>Kategori <span className="text-rose-500">*</span></label>
                        {/* datalist: bisa diketik bebas atau dipilih dari kategori yang sudah ada */}
                        <input
                            id="kategori"
                            type="text"
                            list="kategori-artikel"
                            value={data.kategori}
                            onChange={(e) => setData('kategori', e.target.value)}
                            placeholder="Ketik atau pilih kategori"
                            className={inputClass}
                        />
                        <datalist id="kategori-artikel">
                            {kategoriList.map((k) => <option key={k} value={k} />)}
                        </datalist>
                        {errors.kategori && <ErrorLabels error={errors.kategori} />}
                    </div>

                    <div className="space-y-1.5">
                        <span className={labelClass}>Status <span className="text-rose-500">*</span></span>
                        <div className="grid grid-cols-2 gap-2">
                            {['Draf', 'Terbit'].map((s) => (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => setData('status', s)}
                                    className={`py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${data.status === s
                                        ? s === 'Terbit'
                                            ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                                            : 'bg-amber-50 border-amber-500 text-amber-700'
                                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                                        }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                        {errors.status && <ErrorLabels error={errors.status} />}
                    </div>
                </div>

                <div className="space-y-1.5">
                    <span className={labelClass}>Gambar Utama</span>
                    <input
                        id="gambar_utama"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                            const file = e.target.files[0];
                            if (!file) return;
                            setData('gambar_utama', file);
                            setPreview(format.fileToUrl(file));
                            e.target.value = '';
                        }}
                    />
                    <label
                        htmlFor="gambar_utama"
                        className="h-44 rounded-2xl border-2 border-dashed border-stone-300 hover:border-primary/60 bg-white hover:bg-primary/5 grid place-items-center cursor-pointer transition overflow-hidden"
                    >
                        {preview
                            ? <img src={preview} alt="Pratinjau gambar" className="w-full h-full object-cover" />
                            : <span className="flex flex-col items-center gap-1.5 text-stone-400 text-xs font-semibold">
                                <ImagePlus className="w-6 h-6" />
                                Klik untuk memilih gambar (maks. 2MB)
                            </span>}
                    </label>
                    {errors.gambar_utama && <ErrorLabels error={errors.gambar_utama} />}
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="isi_konten" className={labelClass}>Isi Konten <span className="text-rose-500">*</span></label>
                    <textarea
                        id="isi_konten"
                        rows={8}
                        value={data.isi_konten}
                        onChange={(e) => setData('isi_konten', e.target.value)}
                        placeholder="Tulis isi artikel di sini..."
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
                    <span>{processing ? 'Menyimpan...' : value ? 'Simpan Perubahan' : 'Simpan Artikel'}</span>
                </button>
            </div>
        </form>
    );
};
export default FormArtikel;
