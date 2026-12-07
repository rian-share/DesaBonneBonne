import { Deferred, Head, Link } from "@inertiajs/react";
import { route } from "ziggy-js";
import MainLayout from "../../Layouts/mainLayout";
import { formatTanggal } from "../../features/indeks_desa/utils/indeksDesa";
import { SkeletonDetailPotensi } from "./partials/skeletonPotensi";

const IsiPotensi = ({ potensi, lainnya }) => {
    // baris berawalan "## " = sub-judul (sama dengan petunjuk di form admin), baris lain = paragraf
    const isi = potensi.isi_konten.split('\n').map((b) => b.trim()).filter(Boolean);

    return (
        <>
            <article className="mt-5 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5">
                <img
                    src={`/storage/${potensi.gambar}`}
                    alt={potensi.judul}
                    fetchPriority="high"
                    className="aspect-[16/9] w-full object-cover md:aspect-[21/9]"
                />
                <div className="p-5 sm:p-8">
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        {potensi.kategori}
                    </span>
                    <h1 className="mt-3 text-2xl font-bold text-primary sm:text-3xl lg:text-4xl">{potensi.judul}</h1>
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-500">
                        <span><i className="bx bx-calendar" /> {formatTanggal(potensi.created_at)}</span>
                        {potensi.user && <span><i className="bx bx-user" /> Ditulis oleh {potensi.user.nama_operator}</span>}
                        <span><i className="bx bx-show" /> Dilihat {potensi.jumlah_dilihat} kali</span>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-slate-100 pt-6 text-sm leading-relaxed text-slate-700 sm:text-base">
                        {isi.map((b, i) => b.startsWith('## ')
                            ? <h2 key={i} className="pt-2 text-lg font-bold text-slate-800 sm:text-xl">{b.slice(3)}</h2>
                            : <p key={i}>{b}</p>)}
                    </div>
                </div>
            </article>

            {lainnya.length > 0 && (
                <section className="mt-10">
                    <h2 className="text-xl font-bold text-primary sm:text-2xl">Potensi Lainnya</h2>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {lainnya.map((p) => (
                            <Link
                                key={p.id}
                                href={route('potensi.show', p.slug)}
                                className="group overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="h-40 overflow-hidden">
                                    <img
                                        src={`/storage/${p.gambar}`}
                                        alt={p.judul}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-slate-700 group-hover:text-primary">{p.judul}</h3>
                                    <p className="mt-1 line-clamp-2 text-xs text-slate-500 sm:text-sm">{p.ringkasan}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </>
    );
};

// judul dikirim langsung (title & sebelum isi dimuat); isi & potensi lainnya dimuat susulan (Inertia::defer grup 'potensi')
const DetailPotensi = ({ judul, potensi, lainnya }) => (
    <>
        <Head title={judul} />
        <div className="mx-auto max-w-5xl px-4 pb-12 pt-24 text-black sm:px-6 md:pt-32 lg:px-8">
            <Link href={route('potensi.index')} className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 transition hover:text-primary">
                <i className="bx bx-left-arrow-alt text-lg" aria-hidden="true" /> Semua Potensi
            </Link>

            <Deferred data={['potensi', 'lainnya']} fallback={<SkeletonDetailPotensi />}>
                <IsiPotensi potensi={potensi} lainnya={lainnya} />
            </Deferred>
        </div>
    </>
);
DetailPotensi.layout = (page) => <MainLayout children={page} />;
export default DetailPotensi;
