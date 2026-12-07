import { useState, useEffect } from "react";
import { Upload, UserRound, X } from "lucide-react";
import format from '../../../utils/format';
import { useAddProfilKepdes } from "../hooks/useAddProfilKepdes";
import { router, usePage } from "@inertiajs/react";
const ProfilKepdes = () => {
    const [urlImgKades, setUrlImgKades] = useState(null);
    const [isUpdate, setIsUpdate] = useState(false);
    const datas = usePage().props;
    const { data, setData, errors, processing, submitData } = useAddProfilKepdes(setUrlImgKades, setIsUpdate);
    const handleChangeImgKades = (e) => {
        const file = e.target.files[0];
        // dialog ditutup tanpa memilih file: createObjectURL(undefined) akan error
        if (!file) return;
        setUrlImgKades(format.fileToUrl(file));
        setData('foto_kepdes', file);
        // dikosongkan agar file yang sama bisa dipilih lagi setelah dibatalkan
        e.target.value = '';
    }
    const batalkanFoto = () => {
        setUrlImgKades(null);
        setData('foto_kepdes', null);
    }
    return (
        <div className="lg:row-span-2 bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary grid place-items-center shrink-0">
                    <UserRound className="w-4 h-4" />
                </div>
                <div>
                    <h3 className="font-extrabold text-stone-800 text-sm sm:text-base">Foto & Sambutan Kepala Desa</h3>
                    <p className="text-xs text-stone-500 mt-0.5">Informasi pimpinan desa yang muncul pada seksi sambutan</p>
                </div>
            </div>

            <form className="flex-1 flex flex-col gap-4" onSubmit={submitData}>
                <div className="relative flex-1 flex flex-col gap-4 rounded-2xl">

                    {processing && (
                        <div className="absolute inset-0 bg-white/75 backdrop-blur-[2px] flex flex-col items-center justify-center z-20 rounded-2xl transition-all duration-200">
                            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    )}

                    <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        id="foto-kades"
                        onChange={handleChangeImgKades}
                        disabled={processing}
                    />

                    <div className="flex items-center gap-4 bg-bg p-3 rounded-2xl border border-stone-200/70">
                        <div className="w-20 h-20 lg:w-24 lg:h-24 bg-stone-100 rounded-2xl border border-stone-200/80 shrink-0 overflow-hidden">
                            <img
                                src={urlImgKades || (datas.profil_kepdes?.foto_kepdes ? `/storage/${datas.profil_kepdes?.foto_kepdes}` : '/img/pngtree-kepala-daerah-png-image_6358748.png')}
                                alt="foto-kades"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="space-y-1.5 min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <label htmlFor={processing ? undefined : "foto-kades"}>
                                    <div
                                        className={`inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-stone-200/80 text-stone-700 rounded-xl text-xs font-bold shadow-2xs transition ${processing
                                            ? 'opacity-50 cursor-not-allowed'
                                            : 'hover:border-primary/40 hover:text-primary cursor-pointer'
                                            }`}
                                    >
                                        <Upload className="w-3.5 h-3.5" />
                                        {urlImgKades ? 'Ganti Foto' : 'Unggah Foto Baru'}
                                    </div>
                                </label>
                                {urlImgKades && (
                                    <button
                                        type="button"
                                        onClick={batalkanFoto}
                                        disabled={processing}
                                        className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <X className="w-3.5 h-3.5" />
                                        Batalkan
                                    </button>
                                )}
                            </div>
                            <p className="text-[10px] text-stone-400">Format PNG/JPG transparan/formal (Maks 2MB)</p>
                            {errors.foto_kepdes && <p className="text-xs font-medium text-rose-600">{errors.foto_kepdes}</p>}
                        </div>
                    </div>

                    {/* Input Nama */}
                    <div className="space-y-1.5">
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500">Nama Kepala Desa</label>
                        <input
                            type="text"
                            className="w-full px-3 py-2.5 rounded-xl bg-bg border border-stone-200/80 text-sm text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition disabled:text-stone-400"
                            value={data.nama_kepdes ?? datas.profil_kepdes?.nama_kepdes ?? ''}
                            onChange={(e) => setData('nama_kepdes', e.target.value)}
                            disabled={processing}
                            placeholder="Silahkan isi....."
                        />
                        {errors.nama_kepdes && <p className="text-xs font-medium text-rose-600">{errors.nama_kepdes}</p>}
                    </div>

                    {/* Input Sambutan */}
                    {/* tumbuh mengisi tinggi kartu yang membentang dua baris bento */}
                    <div className="flex-1 flex flex-col gap-1.5">
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500">Kata Sambutan</label>
                        <textarea
                            rows={4}
                            className="flex-1 min-h-28 w-full px-3 py-2.5 rounded-xl bg-bg border border-stone-200/80 text-sm text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition disabled:text-stone-400 resize-none scrollbar-thin"
                            value={data.kata_sambutan ?? datas.profil_kepdes?.kata_sambutan ?? ''}
                            onChange={(e) => setData('kata_sambutan', e.target.value)}
                            disabled={processing}
                            placeholder="Silahkah isi...."
                        />
                        {errors.kata_sambutan && <p className="text-xs font-medium text-rose-600">{errors.kata_sambutan}</p>}
                    </div>
                </div>

                <button
                    type="submit"
                    className="mt-auto w-full px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold transition cursor-pointer shadow-2xs disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!isUpdate || processing}
                >
                    Simpan Profil Kepala Desa
                </button>
            </form>
        </div>
    )
}
export default ProfilKepdes
