import { useState } from "react";
import { usePage } from "@inertiajs/react";
import { ImagePlus, Network, Trash2, Upload } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import format from "../../../utils/format";
import LoadingSubmit from "../../../components/loadingSubmit";
import ErrorLabels from "../../../components/errorLabels";
import IsDeleteConfirm from "../../../components/isDeleteConfirms";
import { useAddBaganDesa } from "../hooks/useAddBaganDesa";

const BAGAN = [
    {
        id: 'bagan-pemerintahan-desa',
        title: 'Struktur Organisasi Pemerintahan Desa',
        hint: 'Bagan kepala desa, sekretaris, kasi, kaur, dan kepala dusun',
    },
    {
        id: 'bagan-bpd',
        title: 'Struktur Organisasi Badan Permusyawaratan Desa',
        hint: 'Bagan ketua, wakil, sekretaris, dan anggota BPD',
    },
];

const FormBagan = ({ id, title, hint, gambarTersimpan }) => {
    const [preview, setPreview] = useState(null);
    const [isDelete, setIsDelete] = useState(false);
    const { data, setData, processing, errors, submitData } = useAddBaganDesa(id, setPreview);
    const gambar = preview ?? (gambarTersimpan ? `/storage/${gambarTersimpan}` : null);

    return (
        <form onSubmit={submitData} className="relative rounded-2xl border border-stone-200/70 bg-bg p-3 flex flex-col gap-3">
            {processing && <LoadingSubmit />}
            <div className="px-1">
                <p className="text-xs font-extrabold text-stone-800">{title}</p>
                <p className="text-[11px] text-stone-500 mt-0.5">{hint}</p>
            </div>

            <input
                type="file"
                id={id}
                className="hidden"
                accept="image/*"
                disabled={processing}
                onChange={(e) => {
                    const file = e.target.files[0];
                    if (!file) return;
                    setData('image', file);
                    setPreview(format.fileToUrl(file));
                    // dikosongkan agar file yang sama bisa dipilih lagi setelah dibatalkan
                    e.target.value = '';
                }}
            />
            <div className="relative">
                {preview && (
                    <button
                        type="button"
                        title="Batalkan gambar"
                        onClick={() => {
                            setPreview(null);
                            setData('image', null);
                        }}
                        className="absolute top-2 right-2 z-10 p-2 rounded-xl bg-white/90 hover:bg-rose-50 text-rose-600 shadow-2xs transition cursor-pointer"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                )}
                {!preview && gambarTersimpan && (
                    <button
                        type="button"
                        title="Hapus bagan tersimpan"
                        aria-label={`Hapus gambar ${title}`}
                        onClick={() => setIsDelete(true)}
                        className="absolute top-2 right-2 z-10 p-2 rounded-xl bg-white/90 hover:bg-rose-50 text-rose-600 shadow-2xs transition cursor-pointer"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                )}
                <label htmlFor={id}>
                    <div className="h-56 sm:h-64 rounded-xl border-2 border-dashed border-stone-300 hover:border-primary/60 bg-white hover:bg-primary/5 flex flex-col items-center justify-center text-center p-1.5 cursor-pointer transition overflow-hidden">
                        {gambar ? (
                            <img src={gambar} alt={title} className="w-full h-full object-contain rounded-lg" />
                        ) : (
                            <div className="space-y-1.5 px-4">
                                <div className="w-11 h-11 mx-auto rounded-2xl bg-bg border border-stone-200/80 shadow-2xs grid place-items-center text-primary">
                                    <ImagePlus className="w-5 h-5" />
                                </div>
                                <p className="text-xs font-bold text-stone-700">Unggah Gambar Bagan</p>
                                <p className="text-[10px] text-stone-400">Format: JPG, PNG (Maks. 2MB)</p>
                                <p className="text-[10px] text-stone-400">Rekomendasi: orientasi landscape</p>
                            </div>
                        )}
                    </div>
                </label>
            </div>
            {gambar && !preview && (
                <p className="text-[10px] text-stone-400 px-1">Bagan saat ini. Klik gambar untuk menggantinya.</p>
            )}
            {errors.image && <ErrorLabels error={errors.image} />}

            <button
                type="submit"
                disabled={!data.image || processing}
                className="w-full py-2.5 px-4 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold flex justify-center items-center gap-2 transition cursor-pointer shadow-2xs disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Upload className="w-3.5 h-3.5" />
                Simpan Bagan
            </button>
            <AnimatePresence>
                {isDelete && (
                    <IsDeleteConfirm
                        key={`delete-${id}`}
                        title="Hapus Gambar Bagan?"
                        description="Gambar bagan akan dihapus permanen dan tidak dapat dipulihkan."
                        setIsOpenConfirm={setIsDelete}
                        dataComponent={['bagan_desa']}
                        itemName={title}
                        itemId={id}
                        url="admin.deleteImgProfile"
                    />
                )}
            </AnimatePresence>
        </form>
    );
};

const BaganDesa = () => {
    const baganDesa = usePage().props.bagan_desa ?? {};
    return (
        <div className="md:col-span-2 lg:col-span-3 bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary grid place-items-center shrink-0">
                    <Network className="w-4 h-4" />
                </div>
                <div>
                    <h3 className="font-extrabold text-stone-800 text-sm sm:text-base">Bagan Struktur Organisasi Desa</h3>
                    <p className="text-xs text-stone-500 mt-0.5">Gambar bagan yang tampil pada halaman profil desa</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {BAGAN.map((bagan) => (
                    <FormBagan key={bagan.id} {...bagan} gambarTersimpan={baganDesa[bagan.id]} />
                ))}
            </div>
        </div>
    );
}
export default BaganDesa;
