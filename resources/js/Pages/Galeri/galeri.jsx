import { Deferred, Head, router } from "@inertiajs/react";
import { useRef, useState } from "react";
import { route } from "ziggy-js";
import MainLayout from "../../Layouts/mainLayout";
import Pagination from "../../components/pagination";
import MediaPreview from "../../features/cms/galeri/components/mediaPreview";
import { SkeletonDaftarGaleri, SkeletonKategoriGaleri } from "./partials/skeletonGaleri";

const TIPE = [
    { value: '', label: 'Semua', ikon: 'bx-grid-alt' },
    { value: 'Foto', label: 'Foto', ikon: 'bx-image' },
    { value: 'Video', label: 'Video', ikon: 'bx-video' },
];

const tombolFilter = (aktif) => `shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${aktif
    ? 'bg-primary text-white shadow-md'
    : 'bg-white text-slate-600 shadow-sm ring-1 ring-black/5 hover:text-primary'}`;

// foto dibuka besar dengan <dialog> bawaan browser (Esc & fokus sudah ditangani browser)
const Lightbox = ({ dialogRef, foto, indeks, setIndeks }) => {
    const item = foto[indeks];
    const geser = (arah) => setIndeks((i) => (i + arah + foto.length) % foto.length);
    return (
        <dialog
            ref={dialogRef}
            aria-label="Pratinjau foto"
            onClose={() => setIndeks(null)}
            onClick={(e) => e.target === e.currentTarget && dialogRef.current.close()}
            onKeyDown={(e) => {
                if (foto.length < 2) return;
                if (e.key === 'ArrowLeft') geser(-1);
                if (e.key === 'ArrowRight') geser(1);
            }}
            className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none flex-col items-center justify-center bg-black/90 p-4 text-white open:flex backdrop:bg-transparent"
        >
            {item && (
                <>
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                        <span className="text-sm text-white/70">{indeks + 1} / {foto.length}</span>
                        <button type="button" autoFocus onClick={() => dialogRef.current.close()} aria-label="Tutup" className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/10 text-3xl transition hover:bg-white/20">
                            <i className="bx bx-x" aria-hidden="true" />
                        </button>
                    </div>
                    <img src={`/storage/${item.tautan_berkas}`} alt={item.judul} className="max-h-[75vh] max-w-full rounded-xl object-contain" />
                    <div className="mt-4 text-center">
                        <span className="text-xs font-semibold uppercase tracking-wider text-white/60">{item.kategori}</span>
                        <p className="font-bold sm:text-lg">{item.judul}</p>
                    </div>
                    {foto.length > 1 && [[-1, 'left-2 sm:left-6', 'bx-chevron-left', 'Foto sebelumnya'], [1, 'right-2 sm:right-6', 'bx-chevron-right', 'Foto berikutnya']].map(([arah, posisi, ikon, label]) => (
                        <button key={arah} type="button" onClick={() => geser(arah)} aria-label={label} className={`absolute top-1/2 ${posisi} grid h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 text-4xl transition hover:bg-white/20`}>
                            <i className={`bx ${ikon}`} aria-hidden="true" />
                        </button>
                    ))}
                </>
            )}
        </dialog>
    );
};

// galeri & kategori dimuat susulan (Inertia::defer grup 'galeri' di Index::daftarGaleri)
const Galeri = ({ filter, kategori, galeri }) => {
    const [tipe, setTipe] = useState(filter.tipe ?? '');
    const [kategoriAktif, setKategoriAktif] = useState(filter.kategori ?? '');
    const [isLoading, setIsLoading] = useState(false);
    const [indeks, setIndeks] = useState(null);
    const dialogRef = useRef();

    // hanya foto unggahan yang bisa dibuka di lightbox; video tetap diputar/dibuka dari kartunya
    const foto = (galeri?.data ?? []).filter((g) => g.tipe === 'Foto' && g.tautan_berkas);

    const saring = (t, k) => router.get(
        route('galeri.index'),
        { tipe: t || undefined, kategori: k || undefined },
        {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            only: ['galeri'],
            onStart: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
        }
    );

    const bukaFoto = (id) => {
        setIndeks(foto.findIndex((f) => f.id === id));
        dialogRef.current.showModal();
    };

    return (
        <>
            <Head title="Galeri Desa" />
            <div className="mx-auto max-w-7xl px-4 pb-12 pt-24 text-black sm:px-6 md:pt-32 lg:px-8">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div className="text-center sm:text-left">
                        <h1 className="text-3xl font-bold text-primary lg:text-4xl">Galeri Desa</h1>
                        <p className="mt-1 text-sm font-medium text-slate-600 sm:text-lg">
                            Dokumentasi foto dan video kegiatan di Desa Bonne-bonne.
                        </p>
                    </div>
                    <div role="group" aria-label="Filter tipe media" className="inline-flex self-center rounded-full bg-white p-1 shadow-md ring-1 ring-black/5 sm:self-start lg:self-auto">
                        {TIPE.map((t) => (
                            <button
                                key={t.label}
                                type="button"
                                aria-pressed={tipe === t.value}
                                onClick={() => { setTipe(t.value); saring(t.value, kategoriAktif); }}
                                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${tipe === t.value ? 'bg-primary text-white shadow' : 'text-slate-600 hover:text-primary'}`}
                            >
                                <i className={`bx ${t.ikon} text-base`} aria-hidden="true" /> {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-6">
                    <Deferred data="kategori" fallback={<SkeletonKategoriGaleri />}>
                        <div role="group" aria-label="Filter kategori" className="none-scroll flex gap-2 overflow-x-auto pb-1">
                            {['', ...(kategori ?? [])].map((k) => (
                                <button
                                    key={k || 'semua'}
                                    type="button"
                                    aria-pressed={kategoriAktif === k}
                                    onClick={() => { setKategoriAktif(k); saring(tipe, k); }}
                                    className={tombolFilter(kategoriAktif === k)}
                                >
                                    {k || 'Semua Kategori'}
                                </button>
                            ))}
                        </div>
                    </Deferred>
                </div>

                <Deferred data="galeri" fallback={<SkeletonDaftarGaleri />}>
                    {galeri?.data.length === 0 ? (
                        <div className="mt-6 rounded-2xl bg-white px-6 py-14 text-center shadow-lg ring-1 ring-black/5">
                            <i className="bx bx-images text-5xl text-primary/40" aria-hidden="true" />
                            <p className="mt-2 font-bold text-slate-700">
                                {tipe || kategoriAktif ? 'Tidak ada media dengan filter ini' : 'Belum ada foto atau video di galeri'}
                            </p>
                        </div>
                    ) : (
                        <div className={`transition-opacity duration-300 ${isLoading ? 'opacity-50' : ''}`} aria-busy={isLoading}>
                            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                                {galeri?.data.map((item) => (
                                    <div key={item.id} className="group relative aspect-square overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/5">
                                        <MediaPreview item={item} />
                                        {item.tipe === 'Foto' && item.tautan_berkas && (
                                            <button
                                                type="button"
                                                onClick={() => bukaFoto(item.id)}
                                                aria-label={`Lihat foto ${item.judul}`}
                                                className="absolute inset-0 cursor-zoom-in focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-primary"
                                            />
                                        )}
                                        {item.tipe === 'Video' && (
                                            <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white">
                                                <i className="bx bx-video" aria-hidden="true" /> Video
                                            </span>
                                        )}
                                        {/* pointer-events-none agar kontrol video / tombol play di bawahnya tetap bisa diklik */}
                                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3">
                                            <span className="text-[10px] font-semibold uppercase tracking-wider text-white/80">{item.kategori}</span>
                                            <h2 className="line-clamp-1 text-sm font-bold text-white">{item.judul}</h2>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {galeri?.last_page > 1 && (
                                <div className="mt-8">
                                    <Pagination Links={galeri.links} total={galeri.total} from={galeri.from} to={galeri.to} only={['galeri']} preserveState />
                                </div>
                            )}
                        </div>
                    )}
                </Deferred>
            </div>
            <Lightbox dialogRef={dialogRef} foto={foto} indeks={indeks} setIndeks={setIndeks} />
        </>
    );
};
Galeri.layout = (page) => <MainLayout children={page} />;
export default Galeri;
