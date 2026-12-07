import {
    Calendar,
    Eye,
    FileText,
    Image as ImageIcon,
    Newspaper,
    PenLine,
    Plus,
    Search,
    Send,
    TrendingUp,
    User,
} from "lucide-react";
import { useRef, useState } from "react";
import { Deferred, router, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
import { AnimatePresence } from "framer-motion";
import SkeletonKelolaBerita from "../../../../features/cms/berita/components/skeletonKelolaBerita";
import ActionArtikel from "../../../../features/cms/berita/components/actionArtikel";
import FormArtikel from "../../../../features/cms/berita/components/formArtikel";
import { ARTIKEL_PROPS } from "../../../../features/cms/berita/hooks/useFormArtikel";
import TemplateForm from "../../../../components/templateForm";
import Pagination from "../../../../components/pagination";

const formatTanggal = (tgl) =>
    tgl ? new Date(tgl).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Belum terbit';

const storageUrl = (path) => (path ? `/storage/${path}` : null);

const StatusBadge = ({ status }) => (
    <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${status === 'Terbit'
            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
            : 'bg-amber-50 text-amber-700 border border-amber-200/80'
            }`}
    >
        <span className={`w-1.5 h-1.5 rounded-full ${status === 'Terbit' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
        {status}
    </span>
);

const Thumbnail = ({ src, alt, className = '' }) => (
    <div className={`bg-stone-100 grid place-items-center overflow-hidden ${className}`}>
        {src
            ? <img src={src} alt={alt} className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.03]" />
            : <ImageIcon className="w-6 h-6 text-stone-300" />}
    </div>
);

const EmptyArtikel = ({ isFiltered, onTulis }) => (
    <div className="bg-white rounded-3xl border border-dashed border-stone-300 py-14 px-6 flex flex-col items-center text-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary grid place-items-center">
            {isFiltered ? <Search className="w-6 h-6" /> : <Newspaper className="w-6 h-6" />}
        </div>
        <div className="space-y-1">
            <p className="font-extrabold text-stone-800">
                {isFiltered ? 'Artikel tidak ditemukan' : 'Belum ada artikel'}
            </p>
            <p className="text-xs text-stone-500 max-w-sm">
                {isFiltered
                    ? 'Coba gunakan kata kunci lain atau ubah filter status.'
                    : 'Mulai bagikan kabar dan kegiatan desa dengan menulis artikel pertama Anda.'}
            </p>
        </div>
        {!isFiltered && (
            <button
                type="button"
                onClick={onTulis}
                className="mt-1 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold transition cursor-pointer shadow-2xs"
            >
                <Plus className="w-4 h-4" />
                Tulis Artikel Pertama
            </button>
        )}
    </div>
);

const DaftarBerita = () => {
    const { artikel, statistik_artikel: stat } = usePage().props;
    const [search, setSearch] = useState(() => new URLSearchParams(window.location.search).get('search') ?? '');
    const [status, setStatus] = useState(() => new URLSearchParams(window.location.search).get('status') ?? 'Semua');
    const [isLoading, setIsLoading] = useState(false);
    const [isOpenForm, setIsOpenForm] = useState(false);
    const timer = useRef();
    const terpopuler = stat.terpopuler;

    const cari = (s, st) => router.get(
        route('admin.cms'),
        { search: s || undefined, status: st === 'Semua' ? undefined : st },
        {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            only: ['artikel'],
            onStart: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
        }
    );

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => cari(value, status), 400);
    };

    const handleStatus = (value) => {
        setStatus(value);
        clearTimeout(timer.current);
        cari(search, value);
    };

    // persentase hanya untuk tampilan bar proporsi
    const persen = (n) => (stat.total ? Math.round((n / stat.total) * 100) : 0);
    const stats = [
        { label: 'Total Artikel', value: stat.total, Icon: FileText },
        { label: 'Terbit', value: stat.terbit, Icon: Send, bar: 'bg-emerald-500' },
        { label: 'Draf', value: stat.draf, Icon: PenLine, bar: 'bg-amber-500' },
    ];

    return (
        <div className="space-y-4">
            {/* Bento: ringkasan */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Sorotan artikel terpopuler: hanya tampil jika sudah ada artikel terbit yang dibaca */}
                {terpopuler && (
                    <div className="col-span-2 lg:row-span-2 bg-white rounded-3xl border border-stone-200/80 shadow-2xs overflow-hidden flex flex-col">
                        <Thumbnail src={storageUrl(terpopuler.gambar_utama)} alt={terpopuler.judul} className="h-40 sm:h-48" />
                        <div className="p-5 space-y-2 flex-1 flex flex-col">
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                                <TrendingUp className="w-3.5 h-3.5" />
                                Artikel Terpopuler
                            </span>
                            <h3 className="text-base font-extrabold text-stone-800 leading-snug line-clamp-2">
                                {terpopuler.judul}
                            </h3>
                            <p className="text-xs text-stone-500 leading-relaxed line-clamp-2">{terpopuler.isi_konten}</p>
                            <div className="mt-auto pt-2 flex flex-wrap items-center gap-3 text-[11px] text-stone-500 font-medium">
                                <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{terpopuler.jumlah_dilihat}x dilihat</span>
                                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{formatTanggal(terpopuler.tanggal_terbit)}</span>
                            </div>
                        </div>
                    </div>
                )}

                {stats.map(({ label, value, Icon, bar }) => (
                    <div key={label} className="bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-5 flex flex-col justify-between gap-4">
                        <div className="flex items-start justify-between gap-2">
                            <div className="w-9 h-9 rounded-2xl bg-primary/10 text-primary grid place-items-center">
                                <Icon className="w-4 h-4" />
                            </div>
                            {bar && (
                                <span className="text-[11px] font-bold text-stone-400 tabular-nums">{persen(value)}%</span>
                            )}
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

                {/* Total dilihat */}
                <div className="bg-primary rounded-3xl shadow-2xs p-5 flex flex-col justify-between gap-4 text-bg">
                    <div className="w-9 h-9 rounded-2xl bg-bg/15 grid place-items-center">
                        <Eye className="w-4 h-4" />
                    </div>
                    <div>
                        <p className="text-3xl font-extrabold tabular-nums leading-none">{stat.dilihat.toLocaleString('id-ID')}</p>
                        <p className="mt-1.5 text-xs font-semibold text-bg/80">Total Dilihat</p>
                    </div>
                </div>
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
                            placeholder="Cari judul artikel..."
                            className="w-full pl-9 pr-3 py-2 rounded-xl bg-bg border border-stone-200/80 text-sm text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
                        />
                    </div>
                    <div className="flex gap-1 p-1 bg-stone-100 rounded-xl w-fit">
                        {['Semua', 'Terbit', 'Draf'].map((f) => (
                            <button
                                key={f}
                                type="button"
                                onClick={() => handleStatus(f)}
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
                <button
                    type="button"
                    onClick={() => setIsOpenForm(true)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold transition cursor-pointer shadow-2xs"
                >
                    <Plus className="w-4 h-4" />
                    Tulis Artikel Baru
                </button>
            </div>

            {/* Bento: daftar artikel */}
            {artikel.data.length === 0 ? (
                <EmptyArtikel isFiltered={stat.total > 0} onTulis={() => setIsOpenForm(true)} />
            ) : (
                <div className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 transition-opacity ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}>
                    {artikel.data.map((item, idx) => {
                        // pola bento: kartu pertama tiap halaman dibuat lebar & mendatar
                        const utama = idx === 0;
                        return (
                        <div
                            key={item.id}
                            className={`group bg-white rounded-3xl border border-stone-200/80 shadow-2xs hover:shadow-md hover:border-primary/30 transition overflow-hidden flex flex-col ${utama ? 'md:col-span-2 md:flex-row' : ''}`}
                        >
                            <Thumbnail
                                src={storageUrl(item.gambar_utama)}
                                alt={item.judul}
                                className={utama ? 'h-48 md:h-auto md:min-h-64 md:w-1/2 shrink-0' : 'h-36'}
                            />
                            <div className={`p-4 space-y-3 flex-1 flex flex-col min-w-0 ${utama ? 'sm:p-5' : ''}`}>
                                <div className="flex items-center justify-between gap-2">
                                    <span className="px-2.5 py-0.5 rounded-lg bg-stone-100 text-stone-600 text-[11px] font-bold">
                                        {item.kategori}
                                    </span>
                                    <StatusBadge status={item.status} />
                                </div>
                                <div className="space-y-1">
                                    <h4 className={`font-extrabold text-stone-800 leading-snug line-clamp-2 ${utama ? 'text-base sm:text-lg' : 'text-sm'}`}>{item.judul}</h4>
                                    <p className="text-[11px] font-mono text-stone-400 truncate">/{item.slug}</p>
                                </div>
                                <p className={`text-xs text-stone-500 leading-relaxed ${utama ? 'line-clamp-4' : 'line-clamp-2'}`}>{item.isi_konten}</p>

                                <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                                    <div className="flex flex-col gap-0.5 text-[11px] text-stone-500 font-medium min-w-0">
                                        <span className="flex items-center gap-1 truncate"><User className="w-3 h-3 shrink-0" />{item.user?.nama_operator}</span>
                                        <span className="flex items-center gap-2">
                                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatTanggal(item.tanggal_terbit)}</span>
                                            <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{item.jumlah_dilihat}</span>
                                        </span>
                                    </div>
                                    <ActionArtikel artikel={item} />
                                </div>
                            </div>
                        </div>
                        );
                    })}
                </div>
            )}

            {artikel.total > 10 && <Pagination Links={artikel.links} total={artikel.total} />}

            <AnimatePresence>
                {isOpenForm && (
                    <TemplateForm
                        key="addArtikel"
                        Components={FormArtikel}
                        setIsOpenForm={setIsOpenForm}
                        title="Tulis Artikel Baru"
                        body="Lengkapi judul, kategori, dan isi artikel desa."
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

const KelolaBerita = () => (
    <Deferred data={ARTIKEL_PROPS} fallback={<SkeletonKelolaBerita />}>
        <DaftarBerita />
    </Deferred>
);
export default KelolaBerita;
