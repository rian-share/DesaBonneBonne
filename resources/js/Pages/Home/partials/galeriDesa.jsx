import { Link } from "@inertiajs/react";
import { route } from "ziggy-js";
import MediaPreview from "../../../features/cms/galeri/components/mediaPreview";
const GaleriDesa = ({ galeri }) => {
    if (!galeri.length) return null;
    return (
        <section className="py-8 md:py-12">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div data-aos="zoom-in" className="text-center sm:text-left">
                    <h2 className="text-2xl font-bold text-primary sm:text-3xl lg:text-4xl">
                        Galeri Desa
                    </h2>
                    <p className="mt-1 text-sm font-medium text-slate-600 sm:text-lg">
                        Dokumentasi foto dan video kegiatan di Desa Bonne-bonne.
                    </p>
                </div>
                <Link
                    href={route('galeri.index')}
                    className="hidden shrink-0 rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 sm:inline-block"
                >
                    Lihat Selengkapnya
                </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {galeri.map((item) => (
                    <div
                        key={item.id}
                        className="group relative aspect-square overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/5"
                    >
                        <MediaPreview item={item} />
                        {/* pointer-events-none agar kontrol video / tombol play di bawahnya tetap bisa diklik */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3">
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-white/80">
                                {item.kategori}
                            </span>
                            <h3 className="line-clamp-1 text-sm font-bold text-white">{item.judul}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
export default GaleriDesa;
