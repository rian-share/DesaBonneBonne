import { Link } from "@inertiajs/react";
import { route } from "ziggy-js";
const Option = () => {
    return (
        <section id="jelajahi" className="scroll-mt-20 py-10 md:py-14">
            <div data-aos="fade-up" className="mx-auto max-w-2xl text-center">
                <h2 className="text-2xl font-bold text-primary sm:text-3xl lg:text-4xl">
                    Jelajahi Desa
                </h2>
                <p className="mt-2 text-base font-medium text-slate-600 sm:text-lg">
                    Melalui website ini Anda dapat menjelajahi segala hal yang terkait dengan
                    Desa — pemerintahan, penduduk, demografi, potensi Desa, dan berita
                    terbaru.
                </p>
            </div>

            {/* 7 menu: desktop 1 baris; HP 4 + 3 dengan baris kedua di tengah (grid 8 kolom, tiap menu 2 kolom, menu ke-5 mulai kolom 2) */}
            <div className="mx-auto mt-8 grid grid-cols-8 gap-3 sm:gap-4 md:grid-cols-7 md:gap-5 [&>*]:col-span-2 md:[&>*]:col-span-1 [&>*:nth-child(5)]:col-start-2 md:[&>*:nth-child(5)]:col-start-auto">
                <Link
                    href="/profil"
                    className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/40 sm:p-4"
                >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white sm:h-14 sm:w-14 sm:text-2xl">
                        <i className="bx bx-home-alt" />
                    </span>
                    <span className="text-[11px] font-medium leading-tight text-slate-700 sm:text-sm">
                        Profil Desa
                    </span>
                </Link>

                <Link
                    href="/infografis"
                    className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/40 sm:p-4"
                >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white sm:h-14 sm:w-14 sm:text-2xl">
                        <i className="bx bx-bar-chart-alt-2" />
                    </span>
                    <span className="text-[11px] font-medium leading-tight text-slate-700 sm:text-sm">
                        Infografis
                    </span>
                </Link>

                <Link
                    href={route("infografis.indeks.desa")}
                    className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/40 sm:p-4"
                >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white sm:h-14 sm:w-14 sm:text-2xl">
                        <i className="bx bx-line-chart" />
                    </span>
                    <span className="text-[11px] font-medium leading-tight text-slate-700 sm:text-sm">
                        Indeks Desa
                    </span>
                </Link>

                <Link
                    href="/ppid"
                    className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/40 sm:p-4"
                >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white sm:h-14 sm:w-14 sm:text-2xl">
                        <i className="bx bx-folder-open" />
                    </span>
                    <span className="text-[11px] font-medium leading-tight text-slate-700 sm:text-sm">
                        PPID
                    </span>
                </Link>

                <Link
                    href="/berita"
                    className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/40 sm:p-4"
                >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white sm:h-14 sm:w-14 sm:text-2xl">
                        <i className="bx bx-news" />
                    </span>
                    <span className="text-[11px] font-medium leading-tight text-slate-700 sm:text-sm">
                        Berita
                    </span>
                </Link>

                <Link
                    href="/bansos"
                    className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/40 sm:p-4"
                >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white sm:h-14 sm:w-14 sm:text-2xl">
                        <i className="bx bx-gift" />
                    </span>
                    <span className="text-[11px] font-medium leading-tight text-slate-700 sm:text-sm">
                        Bansos
                    </span>
                </Link>

                <Link
                    href="/galeri"
                    className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/40 sm:p-4"
                >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white sm:h-14 sm:w-14 sm:text-2xl">
                        <i className="bx bx-image" />
                    </span>
                    <span className="text-[11px] font-medium leading-tight text-slate-700 sm:text-sm">
                        Galeri
                    </span>
                </Link>
            </div>
        </section>
    );
};

export default Option;