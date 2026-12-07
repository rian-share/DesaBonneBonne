const Sambutan = ({ profil }) => {
    if (!profil) return null;
    const { foto_kepdes, nama_kepdes, kata_sambutan } = profil;
    return (
        <section className="py-8 md:py-12">
            <div className="grid gap-8 md:grid-cols-[minmax(0,320px)_1fr] md:items-center md:gap-12">
                <div data-aos="fade-right" className="mx-auto md:mx-0">
                    <div className="relative mx-auto h-52 w-52 sm:h-64 sm:w-64 md:h-72 md:w-72">
                        <div className="absolute inset-0 rounded-full bg-primary/15" />
                        {/* inset-0 + ukuran penuh: foto unggahan CMS ukurannya bebas, harus dipaksa mengisi lingkaran */}
                        <img
                            src={foto_kepdes ? `/storage/${foto_kepdes}` : "/img/pngtree-kepala-daerah-png-image_6358748.png"}
                            alt={`${nama_kepdes} — Kepala Desa Bonne-bonne`}
                            className="absolute inset-0 h-full w-full rounded-full border-4 border-white object-cover shadow-lg"
                        />
                    </div>
                </div>
                <div>
                    <h2 className="text-center text-2xl font-bold text-primary sm:text-3xl md:text-left lg:text-4xl">
                        Sambutan Kepala Desa
                    </h2>
                    <p className="mt-1 text-center text-xl font-bold text-slate-800 md:text-left">
                        {nama_kepdes}
                    </p>
                    <p className="text-center text-base font-semibold text-slate-500 md:text-left">
                        Kepala Desa Bonne-bonne
                    </p>
                    <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1 text-sm leading-relaxed text-slate-700 none-scroll-inText sm:text-base md:max-h-none md:overflow-visible">
                        {/* tiap baris di CMS jadi satu paragraf */}
                        {kata_sambutan.split('\n').filter((p) => p.trim()).map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}
                    </div>
                </div>
            </div>
        </section>

    )
}
export default Sambutan;
