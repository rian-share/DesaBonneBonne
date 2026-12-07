import { Deferred, Head, Link } from "@inertiajs/react";
import { route } from "ziggy-js";
import MainLayout from "../../Layouts/mainLayout";
import { formatTanggal } from "../../features/indeks_desa/utils/indeksDesa";
import { KartuBerita } from "./daftarBerita";
import { SkeletonDetailBerita } from "./partials/skeletonBerita";

const IsiBerita = ({ artikel, lainnya }) => (
    <>
        <article className="mt-5 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5">
            {artikel.gambar_utama && (
                <img
                    src={`/storage/${artikel.gambar_utama}`}
                    alt={artikel.judul}
                    fetchPriority="high"
                    className="aspect-[16/9] w-full object-cover md:aspect-[21/9]"
                />
            )}
            <div className="p-5 sm:p-8">
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {artikel.kategori}
                </span>
                <h1 className="mt-3 text-2xl font-bold text-primary sm:text-3xl lg:text-4xl">{artikel.judul}</h1>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-500">
                    <span><i className="bx bx-calendar" aria-hidden="true" /> {formatTanggal(artikel.tanggal_terbit)}</span>
                    {artikel.user && <span><i className="bx bx-user" aria-hidden="true" /> Ditulis oleh {artikel.user.nama_operator}</span>}
                    <span><i className="bx bx-show" aria-hidden="true" /> Dilihat {artikel.jumlah_dilihat} kali</span>
                </div>

                {/* isi dari textarea CMS: tiap baris jadi satu paragraf */}
                <div className="mt-6 space-y-4 border-t border-slate-100 pt-6 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {artikel.isi_konten.split('\n').map((p) => p.trim()).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
                </div>
            </div>
        </article>

        {lainnya.length > 0 && (
            <section className="mt-10">
                <div className="flex items-end justify-between gap-4">
                    <h2 className="text-xl font-bold text-primary sm:text-2xl">Berita Lainnya</h2>
                    <Link href={route('berita.index')} className="shrink-0 text-sm font-semibold text-primary hover:underline">
                        Lihat semua <i className="bx bx-right-arrow-alt align-middle" aria-hidden="true" />
                    </Link>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {lainnya.map((b) => <KartuBerita key={b.id} b={b} tinggiGambar="h-40" />)}
                </div>
            </section>
        )}
    </>
);

// judul dikirim langsung (title & sebelum isi dimuat); isi & berita lainnya dimuat susulan (Inertia::defer grup 'berita')
const DetailBerita = ({ judul, artikel, lainnya }) => (
    <>
        <Head title={judul} />
        <div className="mx-auto max-w-5xl px-4 pb-12 pt-24 text-black sm:px-6 md:pt-32 lg:px-8">
            <Link href={route('berita.index')} className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 transition hover:text-primary">
                <i className="bx bx-left-arrow-alt text-lg" aria-hidden="true" /> Semua Berita
            </Link>

            <Deferred data={['artikel', 'lainnya']} fallback={<SkeletonDetailBerita />}>
                <IsiBerita artikel={artikel} lainnya={lainnya} />
            </Deferred>
        </div>
    </>
);
DetailBerita.layout = (page) => <MainLayout children={page} />;
export default DetailBerita;
