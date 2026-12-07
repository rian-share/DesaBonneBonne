import { Deferred, Head, Link } from "@inertiajs/react";
import { route } from "ziggy-js";
import MainLayout from "../../Layouts/mainLayout";
import { SkeletonDaftarPotensi } from "./partials/skeletonPotensi";

// potensi dimuat susulan (Inertia::defer grup 'potensi' di Index::daftarPotensi)
const DaftarPotensi = ({ potensi }) => (
    <>
        <Head title="Potensi Desa" />
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-24 text-black sm:px-6 md:pt-32 lg:px-8">
            <div className="text-center sm:text-left">
                <h1 className="text-2xl font-bold text-primary sm:text-3xl lg:text-4xl">Potensi Desa</h1>
                <p className="mt-1 text-sm font-medium text-slate-600 sm:text-lg">
                    Segala hal mengenai potensi Desa Bonne-bonne di bidang pertanian, perkebunan, peternakan, perikanan, UMKM, dan wisata.
                </p>
            </div>

            <Deferred data="potensi" fallback={<SkeletonDaftarPotensi />}>
                {potensi.length === 0 ? (
                    <div className="mt-8 rounded-2xl bg-white px-6 py-14 text-center shadow-lg ring-1 ring-black/5">
                        <i className="bx bx-leaf text-5xl text-primary/40" aria-hidden="true" />
                        <p className="mt-2 font-bold text-slate-700">Belum ada potensi desa yang terdaftar</p>
                    </div>
                ) : (
                    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {potensi.map((p) => (
                            <Link
                                key={p.id}
                                href={route('potensi.show', p.slug)}
                                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={`/storage/${p.gambar}`}
                                        alt={p.judul}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span className="absolute right-0 top-0 rounded-bl-xl bg-primary px-3 py-1 text-xs font-semibold text-white">
                                        {p.kategori}
                                    </span>
                                </div>
                                <div className="flex flex-1 flex-col p-4">
                                    <h2 className="text-base font-bold text-slate-700 group-hover:text-primary sm:text-lg">{p.judul}</h2>
                                    <p className="mt-1 line-clamp-3 text-sm text-slate-500">{p.ringkasan}</p>
                                    <div className="mt-auto flex items-center justify-between pt-4 text-xs text-slate-500">
                                        <span><i className="bx bx-show" /> {p.jumlah_dilihat}x dilihat</span>
                                        <span className="inline-flex items-center gap-0.5 font-semibold text-primary">
                                            Selengkapnya <i className="bx bx-right-arrow-alt text-base" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </Deferred>
        </div>
    </>
);
DaftarPotensi.layout = (page) => <MainLayout children={page} />;
export default DaftarPotensi;
