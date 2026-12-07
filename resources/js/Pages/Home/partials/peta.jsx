// shortcut: embed berbasis pencarian nama desa, ganti dengan embed "Bagikan > Sematkan peta" dari Google Maps bila titiknya kurang tepat
export const PETA_DESA_SRC = "https://maps.google.com/maps?q=Bonne-bonne,%20Polewali%20Mandar,%20Sulawesi%20Barat&z=14&output=embed";

const Peta = () => {
    return (
        <section id="peta-desa" className="scroll-mt-20 py-6 md:py-10">
            <div
                data-aos="zoom-in"
                className="overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-200"
            >
                <div className="px-5 pt-6 text-center">
                    <h2 className="text-2xl font-bold text-primary md:text-3xl">Peta Desa</h2>
                    <p className="mt-1 text-sm font-medium text-slate-600 md:text-base">
                        Titik lokasi dan area Desa Bonne-bonne, Kec. Limboro, Kabupaten Polewali
                        Mandar
                    </p>
                </div>
                <div className="mt-5 aspect-video w-full md:aspect-[21/9]">
                    <iframe
                        className="h-full w-full"
                        src={PETA_DESA_SRC}
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Peta Desa Bonne-bonne"
                    />
                </div>
            </div>
        </section>
    )
}
export default Peta;