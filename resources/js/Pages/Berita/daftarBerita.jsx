import { Deferred, Head, Link, router } from "@inertiajs/react";
import { useRef, useState } from "react";
import { route } from "ziggy-js";
import MainLayout from "../../Layouts/mainLayout";
import Pagination from "../../components/pagination";
import { formatTanggal } from "../../features/indeks_desa/utils/indeksDesa";
import { SkeletonDaftarBerita, SkeletonKategoriBerita } from "./partials/skeletonBerita";

// dipakai juga oleh "Berita Lainnya" di detailBerita.jsx
export const KartuBerita = ({ b, tinggiGambar = 'h-48' }) => (
    <Link
        href={route('berita.show', b.slug)}
        className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
        <div className={`relative ${tinggiGambar} overflow-hidden bg-slate-100`}>
            {b.gambar_utama ? (
                <img
                    src={`/storage/${b.gambar_utama}`}
                    alt={b.judul}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            ) : (
                <div className="grid h-full w-full place-items-center text-5xl text-slate-300">
                    <i className="bx bx-image" aria-hidden="true" />
                </div>
            )}
            {b.kategori && (
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur">
                    {b.kategori}
                </span>
            )}
        </div>
        <div className="flex flex-1 flex-col p-4">
            <span className="text-xs font-medium text-slate-500">
                <i className="bx bx-calendar" aria-hidden="true" /> {formatTanggal(b.tanggal_terbit)}
            </span>
            <h2 className="mt-1 line-clamp-2 text-base font-bold text-slate-700 group-hover:text-primary sm:text-lg">{b.judul}</h2>
            {b.cuplikan && <p className="mt-1 line-clamp-3 text-sm text-slate-500">{b.cuplikan}</p>}
            <div className="mt-auto flex items-center justify-between pt-4 text-xs text-slate-500">
                <span><i className="bx bx-user" aria-hidden="true" /> {b.user?.nama_operator ?? 'Admin Desa'}</span>
                <span><i className="bx bx-show" aria-hidden="true" /> {b.jumlah_dilihat}</span>
            </div>
        </div>
    </Link>
);

// artikel & kategori dimuat susulan (Inertia::defer grup 'berita' di Index::daftarBerita)
const DaftarBerita = ({ filter, kategori, artikel }) => {
    const [search, setSearch] = useState(filter.search ?? '');
    const [kategoriAktif, setKategoriAktif] = useState(filter.kategori ?? '');
    const [isLoading, setIsLoading] = useState(false);
    const timer = useRef();

    const cari = (s, k) => router.get(
        route('berita.index'),
        { search: s || undefined, kategori: k || undefined },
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
        setSearch(e.target.value);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => cari(e.target.value, kategoriAktif), 400);
    };

    const pilihKategori = (k) => {
        setKategoriAktif(k);
        clearTimeout(timer.current);
        cari(search, k);
    };

    return (
        <>
            <Head title="Berita Desa" />
            <div className="mx-auto max-w-7xl px-4 pb-12 pt-24 text-black sm:px-6 md:pt-32 lg:px-8">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div className="text-center sm:text-left">
                        <h1 className="text-3xl font-bold text-primary lg:text-4xl">Berita Desa</h1>
                        <p className="mt-1 text-sm font-medium text-slate-600 sm:text-lg">
                            Informasi terbaru seputar peristiwa dan kegiatan di Desa Bonne-bonne.
                        </p>
                    </div>
                    <label className="relative block w-full lg:w-80">
                        <span className="sr-only">Cari berita</span>
                        <i className="bx bx-search pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400" aria-hidden="true" />
                        <input
                            type="search"
                            value={search}
                            onChange={handleSearch}
                            placeholder="Cari judul berita..."
                            className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-11 pr-4 text-sm text-slate-700 shadow-sm placeholder:text-slate-400 focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                    </label>
                </div>

                <div className="mt-6">
                    <Deferred data="kategori" fallback={<SkeletonKategoriBerita />}>
                        <div role="group" aria-label="Filter kategori" className="none-scroll flex gap-2 overflow-x-auto pb-1">
                            {['', ...(kategori ?? [])].map((k) => (
                                <button
                                    key={k || 'semua'}
                                    type="button"
                                    aria-pressed={kategoriAktif === k}
                                    onClick={() => pilihKategori(k)}
                                    className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${kategoriAktif === k
                                        ? 'bg-primary text-white shadow-md'
                                        : 'bg-white text-slate-600 shadow-sm ring-1 ring-black/5 hover:text-primary'}`}
                                >
                                    {k || 'Semua'}
                                </button>
                            ))}
                        </div>
                    </Deferred>
                </div>

                <Deferred data="artikel" fallback={<SkeletonDaftarBerita />}>
                    {artikel?.data.length === 0 ? (
                        <div className="mt-6 rounded-2xl bg-white px-6 py-14 text-center shadow-lg ring-1 ring-black/5">
                            <i className="bx bx-news text-5xl text-primary/40" aria-hidden="true" />
                            <p className="mt-2 font-bold text-slate-700">
                                {search || kategoriAktif ? 'Berita tidak ditemukan' : 'Belum ada berita yang diterbitkan'}
                            </p>
                            {(search || kategoriAktif) && (
                                <p className="mt-1 text-sm text-slate-500">Coba kata kunci atau kategori lain.</p>
                            )}
                        </div>
                    ) : (
                        <div className={`transition-opacity duration-300 ${isLoading ? 'opacity-50' : ''}`} aria-busy={isLoading}>
                            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {artikel?.data.map((b) => <KartuBerita key={b.id} b={b} />)}
                            </div>
                            {artikel?.last_page > 1 && (
                                <div className="mt-8">
                                    <Pagination Links={artikel.links} total={artikel.total} from={artikel.from} to={artikel.to} only={['artikel']} preserveState />
                                </div>
                            )}
                        </div>
                    )}
                </Deferred>
            </div>
        </>
    );
};
DaftarBerita.layout = (page) => <MainLayout children={page} />;
export default DaftarBerita;
