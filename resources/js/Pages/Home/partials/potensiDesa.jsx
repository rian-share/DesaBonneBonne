import { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import { route } from "ziggy-js";

const potensiDesa = ({ potensi }) => {
    const [aktif, setAktif] = useState(0);
    const jumlah = potensi.length;
    const geser = (arah) => setAktif((i) => (i + arah + jumlah) % jumlah);

    // geser otomatis tiap 5 detik; timer diulang setiap slide berganti agar klik manual tidak langsung tertimpa
    useEffect(() => {
        if (jumlah < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const timer = setTimeout(() => geser(1), 5000);
        return () => clearTimeout(timer);
    }, [aktif, jumlah]);

    if (!jumlah) return null;
    return (
        <section className="py-8 md:py-12">
            <div className="rounded-2xl bg-white p-4 shadow-lg md:flex md:items-center md:gap-10 md:p-8">
                <div className="mb-4 text-center md:mb-0 md:w-1/3 md:text-left">
                    <h2 className="text-2xl font-bold text-primary md:text-3xl">
                        Potensi Desa
                    </h2>
                    <p className="mt-1 text-sm font-medium text-slate-600 md:text-base">
                        Informasi tentang potensi dan kemajuan Desa di berbagai bidang: ekonomi,
                        pariwisata, pertanian, industri kreatif, dan kelestarian lingkungan.
                    </p>
                    <Link
                        href={route('potensi.index')}
                        className="mt-4 inline-flex items-center justify-center rounded-full border-2 border-primary px-6 py-2.5 text-sm font-bold text-primary transition-all duration-300 hover:bg-primary hover:text-white"
                    >
                        Lihat Semua Potensi
                    </Link>
                </div>
                <div className="md:w-2/3">
                    <div className="relative w-full" aria-roledescription="carousel" aria-label="Potensi Desa">
                        <div className="relative h-56 overflow-hidden rounded-xl sm:h-72 md:h-80">
                            {potensi.map((p, i) => (
                                <Link
                                    key={p.id}
                                    href={route('potensi.show', p.slug)}
                                    aria-hidden={i !== aktif}
                                    tabIndex={i === aktif ? 0 : -1}
                                    className={`group/slide absolute inset-0 transition-opacity duration-700 ease-in-out ${i === aktif ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                                >
                                    <img
                                        src={`/storage/${p.gambar}`}
                                        className="absolute inset-0 h-full w-full object-cover brightness-75 transition-transform duration-700 group-hover/slide:scale-105"
                                        alt={`${p.judul} Desa Bonne-bonne`}
                                        loading={i === 0 ? 'eager' : 'lazy'}
                                    />
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-4 pb-10 pt-16 sm:px-14">
                                        <h3 className="text-xl font-bold text-white sm:text-2xl">{p.judul}</h3>
                                        <p className="mt-1 line-clamp-2 max-w-xl text-xs text-white/85 sm:text-sm">{p.ringkasan}</p>
                                        <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-white group-hover/slide:underline sm:text-sm">
                                            Selengkapnya <i className="bx bx-right-arrow-alt text-base" />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        {jumlah > 1 && (
                            <>
                                <div className="absolute z-30 flex -translate-x-1/2 bottom-3 left-1/2 space-x-3 rtl:space-x-reverse">
                                    {potensi.map((p, i) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => setAktif(i)}
                                            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${i === aktif ? 'w-6 bg-white' : 'w-2.5 bg-white/60'}`}
                                            aria-current={i === aktif}
                                            aria-label={`Slide ${i + 1}: ${p.judul}`}
                                        />
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => geser(-1)}
                                    className="group absolute top-0 start-0 z-30 flex h-full items-center justify-center px-3 focus:outline-none cursor-pointer"
                                >
                                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/40 group-hover:bg-white/70 group-focus-visible:ring-2 group-focus-visible:ring-white">
                                        <i className="bx bx-chevron-left text-xl text-slate-800" />
                                        <span className="sr-only">Sebelumnya</span>
                                    </span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => geser(1)}
                                    className="group absolute top-0 end-0 z-30 flex h-full items-center justify-center px-3 focus:outline-none cursor-pointer"
                                >
                                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/40 group-hover:bg-white/70 group-focus-visible:ring-2 group-focus-visible:ring-white">
                                        <i className="bx bx-chevron-right text-xl text-slate-800" />
                                        <span className="sr-only">Berikutnya</span>
                                    </span>
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
export default potensiDesa;
