import { Image, ImagePlus, Loader2, Trash2 } from "lucide-react";
import format from '../../../utils/format'
import { useAddImgDasboard } from "../hooks/useAddImgDasboard";
import { usePage } from "@inertiajs/react";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import IsDeleteConfirm from "../../../components/isDeleteConfirms";
const ImgHome = () => {
    const [urlImg, setUrlImg] = useState(null);
    const [isDelete, setIsDelete] = useState(false);
    const { errors, processing, submitData, setData } = useAddImgDasboard(setUrlImg);
    const datas = usePage().props;
    const handleChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setData('image', file);
        setUrlImg(format.fileToUrl(file));
        // dikosongkan agar file yang sama bisa dipilih lagi setelah dibatalkan
        e.target.value = '';
    }
    return (<div className="md:col-span-2 lg:col-span-3 bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary grid place-items-center shrink-0">
                <Image className="w-4 h-4" />
            </div>
            <div>
                <h3 className="font-extrabold text-stone-800 text-sm sm:text-base">Gambar Utama Beranda (Hero Banner)</h3>
                <p className="text-xs text-stone-500 mt-0.5">Gambar tunggal yang tampil sebagai latar utama di beranda portal desa</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Pratinjau Gambar Beranda */}
            <div className="relative h-52 sm:h-60 md:col-span-2 rounded-2xl overflow-hidden border border-stone-200/80 bg-stone-100">
                <img src={`${datas.img ? `/storage/${datas.img}` : `/img/gambarDesaBonneBonne.jpg`}`} alt="gambar_dashboard" className="absolute inset-0 w-full h-full object-cover object-bottom" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-stone-900/10 to-transparent" />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur text-stone-700 text-[11px] font-bold shadow-2xs">
                    <Image className="w-3.5 h-3.5 text-primary" />
                    {datas.img ? 'Gambar Saat Ini' : 'Gambar Bawaan'}
                </span>
                {datas.img && (
                    <button
                        type="button"
                        title="Hapus gambar beranda"
                        aria-label="Hapus gambar beranda"
                        onClick={() => setIsDelete(true)}
                        className="absolute top-3 right-3 p-2 rounded-xl bg-white/90 hover:bg-rose-50 text-rose-600 shadow-2xs transition cursor-pointer"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                )}
            </div>
            <AnimatePresence>
                {isDelete && (
                    <IsDeleteConfirm
                        key="deleteGambarBeranda"
                        title="Hapus Gambar Beranda?"
                        description="Gambar akan dihapus permanen dan beranda kembali memakai gambar bawaan."
                        setIsOpenConfirm={setIsDelete}
                        dataComponent={['img']}
                        itemId="gambar-beranda"
                        url="admin.deleteImgProfile"
                    />
                )}
            </AnimatePresence>

            {/* Area Unggah Gambar */}
            <form className="relative flex flex-col gap-2" onSubmit={submitData}>
                {urlImg && (
                    <button
                        type="button"
                        title="Batalkan gambar"
                        className="absolute top-2 right-2 z-10 p-2 rounded-xl bg-white/90 hover:bg-rose-50 text-rose-600 shadow-2xs transition cursor-pointer"
                        onClick={() => {
                            setUrlImg('');
                            setData('image', null);
                        }}
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                )}
                <input type="file" id="gambar-beranda" className="hidden" accept="image/*" onChange={handleChange} />
                <label htmlFor="gambar-beranda" className="flex-1">
                    <div className="h-52 sm:h-60 md:h-full min-h-52 rounded-2xl border-2 border-dashed border-stone-300 hover:border-primary/60 bg-bg hover:bg-primary/5 flex flex-col items-center justify-center text-center p-1.5 cursor-pointer transition overflow-hidden">
                        {
                            !urlImg ?
                                <div className="space-y-1.5 px-4">
                                    <div className="w-11 h-11 mx-auto rounded-2xl bg-white border border-stone-200/80 shadow-2xs grid place-items-center text-primary">
                                        <ImagePlus className="w-5 h-5" />
                                    </div>
                                    <p className="text-xs font-bold text-stone-700">Ganti Gambar Beranda</p>
                                    <p className="text-[10px] text-stone-400">Format: JPG, PNG (Maks. 2MB)</p>
                                    <p className="text-[10px] text-stone-400">Rekomendasi: 1920 x 1080 px</p>
                                </div>
                                :
                                <img src={urlImg} className="h-full w-full rounded-xl object-cover object-bottom" alt="previewGambar" />
                        }
                    </div>
                </label>
                {urlImg && (
                    <div className="space-y-1.5">
                        {errors.image && <p className="text-xs font-medium text-rose-600">{errors.image}</p>}
                        <button type="submit" className="w-full py-2.5 px-4 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold flex justify-center items-center gap-2 transition cursor-pointer shadow-2xs animate-show">
                            {processing
                                ? <><Loader2 className="w-4 h-4 animate-spin" /><span>Memproses...</span></>
                                : 'Simpan Gambar Beranda'}
                        </button>
                    </div>
                )}
            </form>
        </div>
    </div>)
}
export default ImgHome;
