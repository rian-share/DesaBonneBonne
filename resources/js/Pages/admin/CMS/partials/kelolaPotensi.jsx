import { CheckCircle2, ExternalLink, Eye, EyeOff, Image as ImageIcon, Plus, Search, Sprout, Tag } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Deferred, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
import TemplateForm from "../../../../components/templateForm";
import SkeletonKelolaGaleri from "../../../../features/cms/galeri/components/skeletonKelolaGaleri";
import FormPotensi from "../../../../features/cms/potensi/components/formPotensi";
import ActionPotensi from "../../../../features/cms/potensi/components/actionPotensi";
import { KATEGORI_POTENSI, POTENSI_PROPS } from "../../../../features/cms/potensi/hooks/useFormPotensi";

const FILTER = { Semua: () => true, Aktif: (p) => p.is_aktif, Nonaktif: (p) => !p.is_aktif };

const DaftarPotensi = () => {
    const { potensi } = usePage().props;
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('Semua');
    const [isOpenForm, setIsOpenForm] = useState(false);

    const aktif = potensi.filter((p) => p.is_aktif).length;
    // persentase hanya untuk tampilan bar proporsi
    const persen = (n) => (potensi.length ? Math.round((n / potensi.length) * 100) : 0);
    const stats = [
        { label: 'Tampil di Beranda', value: aktif, Icon: CheckCircle2, bar: 'bg-emerald-500' },
        { label: 'Nonaktif', value: potensi.length - aktif, Icon: EyeOff, bar: 'bg-amber-500' },
        { label: 'Kategori', value: new Set(potensi.map((p) => p.kategori)).size, Icon: Tag },
    ];
    const kataKunci = search.trim().toLowerCase();
    const hasil = potensi.filter((p) => FILTER[status](p) && (p.judul.toLowerCase().includes(kataKunci) || p.kategori.toLowerCase().includes(kataKunci)));

    return (
        <div className="space-y-4">
            {/* Bento: ringkasan, pola sama dengan kartu statistik di tab berita & galeri */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-primary text-bg rounded-3xl shadow-2xs p-5 flex flex-col justify-between gap-4">
                    <div className="w-9 h-9 rounded-2xl bg-bg/15 grid place-items-center">
                        <Sprout className="w-4 h-4" />
                    </div>
                    <div>
                        <p className="text-3xl font-extrabold tabular-nums leading-none">{potensi.length}</p>
                        <p className="mt-1.5 text-xs font-semibold text-bg/80">Total Potensi</p>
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
                                    <div className={`h-full rounded-full ${bar}`} style={{ width: `${persen(value)}%` }} />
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
                            onChange={(e) => setSearch(e.target.value)}
                            aria-label="Cari judul atau kategori potensi"
                            placeholder="Cari judul atau kategori..."
                            className="w-full pl-9 pr-3 py-2 rounded-xl bg-bg border border-stone-200/80 text-sm text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
                        />
                    </div>
                    <div className="flex gap-1 p-1 bg-stone-100 rounded-xl w-fit">
                        {Object.keys(FILTER).map((f) => (
                            <button
                                key={f}
                                type="button"
                                aria-pressed={status === f}
                                onClick={() => setStatus(f)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${status === f
                                    ? 'bg-white text-stone-800 shadow-2xs'
                                    : 'text-stone-500 hover:text-stone-800'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>
                {/* satu kategori = satu halaman; tombol mati jika semua kategori sudah terisi */}
                <button
                    type="button"
                    onClick={() => setIsOpenForm(true)}
                    disabled={potensi.length >= KATEGORI_POTENSI.length}
                    title={potensi.length >= KATEGORI_POTENSI.length ? 'Semua kategori sudah punya halaman potensi' : undefined}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold transition cursor-pointer shadow-2xs disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Plus className="w-4 h-4" />
                    Tambah Potensi
                </button>
            </div>

            {/* Grid potensi */}
            {hasil.length === 0 ? (
                <div className="bg-white rounded-3xl border border-dashed border-stone-300 py-14 px-6 flex flex-col items-center text-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary grid place-items-center">
                        {potensi.length > 0 ? <Search className="w-6 h-6" /> : <Sprout className="w-6 h-6" />}
                    </div>
                    <div className="space-y-1">
                        <p className="font-extrabold text-stone-800">{potensi.length > 0 ? 'Potensi tidak ditemukan' : 'Belum ada potensi desa'}</p>
                        <p className="text-xs text-stone-500 max-w-sm">
                            {potensi.length > 0
                                ? 'Coba kata kunci lain atau ubah filter status.'
                                : 'Tambahkan halaman potensi pertama, misalnya Potensi Pertanian atau Potensi Perikanan.'}
                        </p>
                    </div>
                    {potensi.length === 0 && (
                        <button
                            type="button"
                            onClick={() => setIsOpenForm(true)}
                            className="mt-1 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold transition cursor-pointer shadow-2xs"
                        >
                            <Plus className="w-4 h-4" />
                            Tambah Potensi Pertama
                        </button>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {hasil.map((item) => (
                        <div
                            key={item.id}
                            className="group bg-white rounded-3xl border border-stone-200/80 shadow-2xs hover:shadow-md hover:border-primary/30 transition overflow-hidden flex flex-col"
                        >
                            <div className="relative h-40 bg-stone-100 grid place-items-center overflow-hidden">
                                {item.gambar
                                    ? <img src={`/storage/${item.gambar}`} alt={item.judul} loading="lazy" className={`w-full h-full object-cover transition duration-500 group-hover:scale-[1.03] ${item.is_aktif ? '' : 'grayscale'}`} />
                                    : <ImageIcon className="w-6 h-6 text-stone-300" />}
                                <span className="absolute top-3 left-3 px-2 py-0.5 rounded-lg bg-white/90 backdrop-blur text-stone-700 text-[10px] font-bold shadow-2xs">
                                    {item.kategori}
                                </span>
                            </div>
                            <div className="p-4 space-y-3 flex-1 flex flex-col">
                                <div className="flex items-start justify-between gap-2">
                                    <h4 className="text-sm font-extrabold text-stone-800 leading-snug line-clamp-2">{item.judul}</h4>
                                    <span
                                        className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${item.is_aktif
                                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                                            : 'bg-amber-50 text-amber-700 border-amber-200/80'
                                            }`}
                                    >
                                        <span className={`w-1.5 h-1.5 rounded-full ${item.is_aktif ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                                        {item.is_aktif ? 'Aktif' : 'Nonaktif'}
                                    </span>
                                </div>
                                <p className="text-xs text-stone-500 leading-relaxed line-clamp-3">{item.ringkasan}</p>
                                <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-3 text-[11px] text-stone-500 font-medium">
                                        <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{item.jumlah_dilihat}x dilihat</span>
                                        {/* halaman publik hanya bisa dibuka untuk potensi aktif */}
                                        {item.is_aktif && (
                                            <a href={route('potensi.show', item.slug)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
                                                <ExternalLink className="w-3.5 h-3.5" />Lihat halaman
                                            </a>
                                        )}
                                    </div>
                                    <ActionPotensi potensi={item} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <AnimatePresence>
                {isOpenForm && (
                    <TemplateForm
                        key="addPotensi"
                        Components={FormPotensi}
                        setIsOpenForm={setIsOpenForm}
                        title="Tambah Potensi Desa"
                        body="Satu halaman untuk satu kategori, lengkap dengan banner, ringkasan, dan isi."
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

const KelolaPotensi = () => (
    // kerangka pemuatan galeri dipakai ulang: tata letaknya sama (ringkasan, toolbar, grid kartu)
    <Deferred data={POTENSI_PROPS} fallback={<SkeletonKelolaGaleri />}>
        <DaftarPotensi />
    </Deferred>
);
export default KelolaPotensi;
