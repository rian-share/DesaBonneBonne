import { Link } from "@inertiajs/react";
import { route } from "ziggy-js";
import useIndicator from "../../../Hooks/scrollIndikator";
import { formatTanggal } from "../../../features/indeks_desa/utils/indeksDesa";
const beritaDesa = ({ artikel }) => {
    const { containerRef, indicatorRef } = useIndicator(16, '.berita-item');
    if (!artikel.length) return null;
    return (
        <section className="py-8 md:py-12">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div data-aos="zoom-in" className="text-center sm:text-left">
                    <h2 className="text-2xl font-bold text-primary sm:text-3xl lg:text-4xl">
                        Berita Desa
                    </h2>
                    <p className="mt-1 text-sm font-medium text-slate-600 sm:text-lg">
                        Informasi terbaru seputar peristiwa dan kegiatan di Desa Bonne-bonne.
                    </p>
                </div>
                <Link
                    href={route('berita.index')}
                    className="hidden shrink-0 rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 sm:inline-block"
                >
                    Lihat Berita Lainnya
                </Link>
            </div>
            <div
                ref={containerRef}
                className="none-scroll mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:snap-none sm:pb-0 lg:grid-cols-4"
            >
                {artikel.map((b) => (
                    <Link
                        key={b.id}
                        href={route('berita.show', b.slug)}
                        className="berita-item group w-[82%] shrink-0 snap-center overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-full"
                    >
                        <div className="relative h-44 overflow-hidden bg-slate-100 sm:h-48">
                            {b.gambar_utama ? (
                                <img
                                    src={`/storage/${b.gambar_utama}`}
                                    alt={b.judul}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            ) : (
                                <div className="grid h-full w-full place-items-center text-5xl text-slate-300">
                                    <i className="bx bx-image" />
                                </div>
                            )}
                            <span className="absolute right-0 top-0 rounded-bl-xl bg-primary px-3 py-1 text-xs font-semibold text-white">
                                {formatTanggal(b.tanggal_terbit)}
                            </span>
                        </div>
                        <div className="p-4">
                            <h3 className="h-12 overflow-hidden text-sm font-bold text-slate-700 sm:text-base">
                                {b.judul}
                            </h3>
                            <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                                <span>
                                    <i className="bx bx-user" /> {b.user?.nama_operator}
                                </span>
                                <span>
                                    <i className="bx bx-show" />
                                    {b.jumlah_dilihat}
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            <div
                className="mt-3 flex justify-center gap-2 sm:hidden"
                ref={indicatorRef}
            />
        </section>

    )
}
export default beritaDesa
