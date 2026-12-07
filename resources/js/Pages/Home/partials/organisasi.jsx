import { Link } from "@inertiajs/react";
import useIndicator from "../../../Hooks/scrollIndikator";
const Organisasi = ({ aparatur }) => {
    const { containerRef, indicatorRef} = useIndicator(20, '.org-item');
    if (!aparatur.length) return null;
    return (
        <section className="py-8 md:py-12">
            <div data-aos="zoom-in" className="text-center">
                <h2 className="text-2xl font-bold text-primary md:text-3xl">
                    Struktur Organisasi
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-600 md:text-base">
                    Perangkat Desa Bonne-bonne
                </p>
            </div>
            <div
                ref={containerRef}
                className="none-scroll mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 md:flex md:flex-wrap md:justify-center md:gap-6 md:overflow-visible md:snap-none md:pb-0"
            >
                {aparatur.map((p) => (
                    <div key={p.id} className="org-item w-[70%] shrink-0 snap-center overflow-hidden rounded-2xl bg-primary shadow-lg transition-all duration-500 ease-in-out md:w-[calc((100%-4.5rem)/4)] md:shrink-0">
                        <div className="aspect-[4/5] w-full overflow-hidden">
                            {p.foto_profil ? (
                                <img
                                    src={`/storage/${p.foto_profil}`}
                                    alt={`Foto ${p.nama_operator}`}
                                    loading="lazy"
                                    className="h-full w-full object-cover object-top"
                                />
                            ) : (
                                <div className="grid h-full w-full place-items-center bg-white/10 text-7xl text-white/60">
                                    <i className="bx bx-user" />
                                </div>
                            )}
                        </div>

                        <div className="p-4 text-center text-slate-100">
                            <h3 className="text-lg font-semibold">{p.nama_operator}</h3>
                            <p className="text-sm text-slate-200">{p.jabatan}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div
                className="mt-3 flex justify-center gap-2 md:hidden"
                ref={indicatorRef}
            />
            <div className="mt-6 text-center">
                <Link
                    className="inline-block w-full max-w-xs rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors duration-300 hover:bg-primary hover:text-white sm:w-auto"
                >
                    <i className="bx bx-file mr-1" /> Lihat Semua
                </Link>
            </div>
        </section>
    )
}
export default Organisasi;
