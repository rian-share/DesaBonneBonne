import { Link } from "@inertiajs/react";
const Header = ({ img }) => {
    return (
        <section className="relative h-[62vh] min-h-[420px] w-full overflow-hidden sm:h-[75vh] lg:h-screen lg:max-h-[860px]">
            <img
                src={img ? `/storage/${img}` : "/img/gambarDesaBonneBonne.jpg"}
                alt="Pemandangan Desa Bonne-bonne"
                fetchPriority="high"
                className="absolute inset-0 h-full w-full scale-105 object-cover saturate-[1.15] contrast-[1.05]"
            />
            {/* Pola titik halus: menyamarkan pixel/blur saat gambar resolusinya rendah */}
            <div
                className="absolute inset-0 opacity-30 mix-blend-overlay"
                style={{
                    backgroundImage: "radial-gradient(rgba(0,0,0,0.6) 1px, transparent 1px)",
                    backgroundSize: "3px 3px",
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/10 to-transparent" />
            {/* Vignette: fokus ke tengah, tepi gambar yang kurang tajam jadi tidak menonjol */}
            <div className="absolute inset-0 shadow-[inset_0_0_160px_rgba(0,0,0,0.55)]" />

            <div className="relative z-10 flex h-full max-w-7xl flex-col justify-end px-5 pb-14 sm:px-8 sm:pb-20 lg:mx-auto lg:pb-28">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80 sm:text-base">
                    Selamat Datang di
                </p>
                <h1 className="mt-2 text-4xl font-extrabold leading-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)] sm:text-6xl lg:text-7xl">
                    Desa Bonne-bonne
                </h1>
                <p className="mt-4 max-w-xl text-base font-medium text-white/85 sm:text-lg">
                    Kec. Limboro, Kabupaten Polewali Mandar, Sulawesi Barat — satu portal
                    untuk pemerintahan, kependudukan, potensi, dan berita Desa.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                    <a
                        href="#jelajahi"
                        className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-transform duration-300 hover:-translate-y-0.5 sm:text-base"
                    >
                        Jelajahi Desa
                    </a>
                    <a
                        href="#peta-desa"
                        className="rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-primary sm:text-base"
                    >
                        Lihat Lokasi
                    </a>
                </div>
            </div>

            <div className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 animate-bounce sm:block">
                <i className="bx bx-chevron-down text-3xl text-white/80" />
            </div>
        </section>
    );
};

export default Header;