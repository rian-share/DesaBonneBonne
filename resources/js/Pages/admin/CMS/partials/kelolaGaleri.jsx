import {
    Film,
    Image as ImageIcon,
    Images,
    Search,
    Tag,
    Upload,
} from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import TemplateForm from "../../../../components/templateForm";
import AddMedia from "../../../../features/cms/galeri/components/addMedia";
import ActionMedia from "../../../../features/cms/galeri/components/actionMedia";
import { Deferred, usePage } from "@inertiajs/react";
import SkeletonKelolaGaleri from "../../../../features/cms/galeri/components/skeletonKelolaGaleri";
import Pagination from "../../../../components/pagination";
import LoadingSearchCard from "../../../../components/loadingSearchCard";
import useCariGaleri from "../../../../features/cms/galeri/hooks/useCariGaleri";
import MediaPreview from "../../../../features/cms/galeri/components/mediaPreview";

// pola bento: item tertentu dibuat lebih besar agar grid tidak monoton
const BENTO_SPAN = {
    0: 'sm:col-span-2 sm:row-span-2',
    4: 'sm:col-span-2',
};

const DaftarGaleri = () => {
    const { galeri, statistik_galeri: stat } = usePage().props;
    const [showAddMedia, setShowAddMedia] = useState(false);
    const { search, tipe, isLoading, handleSearch, handleTipe } = useCariGaleri();
    // persentase hanya untuk tampilan bar proporsi terhadap total media
    const persen = (n) => (stat.total ? Math.round((n / stat.total) * 100) : 0);
    const stats = [
        { label: 'Foto', value: stat.foto, Icon: ImageIcon, bar: true },
        { label: 'Video', value: stat.video, Icon: Film, bar: true },
        { label: 'Kategori', value: stat.kategori, Icon: Tag },
    ];

    return (
            <div className="space-y-4">
                {/* Bento: ringkasan, pola sama dengan kartu statistik di tab berita */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-primary text-bg rounded-3xl shadow-2xs p-5 flex flex-col justify-between gap-4">
                        <div className="w-9 h-9 rounded-2xl bg-bg/15 grid place-items-center">
                            <Images className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-3xl font-extrabold tabular-nums leading-none">{stat.total}</p>
                            <p className="mt-1.5 text-xs font-semibold text-bg/80">Total Media</p>
                        </div>
                    </div>

                    {stats.map(({ label, value, Icon, bar }) => (
                        <div key={label} className="bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-5 flex flex-col justify-between gap-4">
                            <div className="flex items-start justify-between gap-2">
                                <div className="w-9 h-9 rounded-2xl bg-primary/10 text-primary grid place-items-center">
                                    <Icon className="w-4 h-4" />
                                </div>
                                {bar && <span className="text-[11px] font-bold text-stone-400 tabular-nums">{persen(value)}%</span>}
                            </div>
                            <div className="space-y-2">
                                <div>
                                    <p className="text-3xl font-extrabold text-stone-800 tabular-nums leading-none">{value}</p>
                                    <p className="mt-1.5 text-xs font-semibold text-stone-500">{label}</p>
                                </div>
                                {bar && (
                                    <div className="h-1.5 rounded-full bg-stone-100 overflow-hidden" aria-hidden="true">
                                        <div className="h-full rounded-full bg-primary" style={{ width: `${persen(value)}%` }} />
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Toolbar */}
                <div className="bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
                        <div className="relative flex-1 max-w-sm">
                            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={search}
                                onChange={handleSearch}
                                aria-label="Cari judul media"
                                placeholder="Cari judul media..."
                                className="w-full pl-9 pr-3 py-2 rounded-xl bg-bg border border-stone-200/80 text-sm text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
                            />
                        </div>
                        <div className="flex gap-1 p-1 bg-stone-100 rounded-xl w-fit">
                            {['Semua', 'Foto', 'Video'].map((f) => (
                                <button
                                    key={f}
                                    type="button"
                                    aria-pressed={tipe === f}
                                    onClick={() => handleTipe(f)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${tipe === f
                                        ? 'bg-white text-stone-800 shadow-2xs'
                                        : 'text-stone-500 hover:text-stone-800'
                                        }`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowAddMedia(true)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold transition cursor-pointer shadow-2xs"
                    >
                        <Upload className="w-4 h-4" />
                        Unggah Media
                    </button>
                </div>

                {/* Bento: grid media */}
                {isLoading ? (
                    <LoadingSearchCard title="Mencari Media" subTitle="Mohon tunggu, data galeri sedang dicari." />
                ) : galeri.data.length === 0 ? (
                    <div className="bg-white rounded-3xl border border-dashed border-stone-300 py-14 px-6 flex flex-col items-center text-center gap-3">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary grid place-items-center">
                            {stat.total > 0 ? <Search className="w-6 h-6" /> : <Images className="w-6 h-6" />}
                        </div>
                        {stat.total > 0 ? (
                            <div className="space-y-1">
                                <p className="font-extrabold text-stone-800">Media tidak ditemukan</p>
                                <p className="text-xs text-stone-500 max-w-sm">Coba kata kunci atau filter tipe yang lain.</p>
                            </div>
                        ) : (
                            <div className="space-y-1">
                                <p className="font-extrabold text-stone-800">Belum ada media</p>
                                <p className="text-xs text-stone-500 max-w-sm">Unggah foto atau video pertama untuk mengisi galeri desa.</p>
                            </div>
                        )}
                    </div>
                ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[200px] sm:grid-flow-row-dense gap-4">
                    {/* grid-flow-dense: isi celah yang ditinggalkan kartu lebar agar grid tidak bolong */}
                    {galeri.data.map((item, idx) => (
                        <div
                            key={item.id}
                            className={`group relative rounded-3xl overflow-hidden border border-stone-200/80 shadow-2xs hover:shadow-md hover:border-primary/30 transition bg-white ${BENTO_SPAN[idx] ?? ''}`}
                        >
                            <MediaPreview item={item} />

                            <div className="absolute top-3 left-3 flex items-center gap-1.5">
                                <span className="px-2 py-0.5 rounded-lg bg-white/90 backdrop-blur text-stone-700 text-[10px] font-bold shadow-2xs">
                                    {item.kategori}
                                </span>
                                <span className="px-2 py-0.5 rounded-lg bg-stone-900/70 backdrop-blur text-white text-[10px] font-bold">
                                    {item.tipe}
                                </span>
                            </div>

                            <ActionMedia media={item} />

                            {/* pointer-events-none agar kontrol video di bawahnya tetap bisa diklik */}
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-stone-900/75 via-stone-900/40 to-transparent">
                                <h4 className="text-sm font-extrabold text-white leading-snug line-clamp-1">{item.judul}</h4>
                                {item.deskripsi && (
                                    <p className="text-[11px] text-white/80 leading-relaxed line-clamp-2 mt-0.5">{item.deskripsi}</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                )}

                {!isLoading && galeri.total > 10 && (
                    <Pagination
                        Links={galeri.links}
                        total={galeri.total}
                        from={galeri.from}
                        to={galeri.to}
                        only={['galeri']}
                        preserveState
                    />
                )}

                <AnimatePresence>
                    {showAddMedia && (
                        <TemplateForm
                            Components={AddMedia}
                            title="Unggah Media Galeri"
                            body="Tambahkan foto atau video dokumentasi kegiatan desa"
                            setIsOpenForm={setShowAddMedia}
                        />
                    )}
                </AnimatePresence>
            </div>
    );
}

const KelolaGaleri = () => (
    <Deferred data={['galeri', 'statistik_galeri']} fallback={<SkeletonKelolaGaleri />}>
        <DaftarGaleri />
    </Deferred>
);
export default KelolaGaleri;
