import { motion } from 'framer-motion';
import { formatAngka, formatTanggal } from '../../../../features/indeks_desa/utils/indeksDesa';
import PilihTahun from '../../../../features/infografis/pilihTahun';

// hero halaman SDGs: deskripsi + panel skor total tahun terpilih (tampil juga di HP)
const HeroSdgs = ({ aktif, lalu, daftarTahun, setTahun }) => {
    const selisih = aktif && lalu ? aktif.skor_total - lalu.skor_total : null;
    return (
        <section className="relative mt-6 overflow-hidden rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />

            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
                <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                            <i className="bx bx-world" aria-hidden="true" /> Pembangunan Berkelanjutan
                        </span>
                        {aktif && daftarTahun.length > 1 && (
                            <PilihTahun daftarTahun={daftarTahun} tahun={aktif.tahun} setTahun={setTahun} className="w-40" kelasTombol="bg-primary px-3 py-2 shadow-md shadow-primary/20" />
                        )}
                    </div>
                    <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl">SDGs Desa Bonne-Bonne</h1>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                        SDGs Desa adalah upaya terpadu mewujudkan 18 tujuan pembangunan berkelanjutan di tingkat desa, mulai dari
                        pengentasan kemiskinan, kesehatan, pendidikan, hingga kelembagaan desa. Skor 0–100 menunjukkan capaian
                        desa pada setiap tujuan.
                    </p>

                    {aktif && (
                        <div className="mt-6 rounded-2xl bg-primary p-5 text-white shadow-lg shadow-primary/20 sm:p-6">
                            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Skor SDGs Desa {aktif.tahun}</p>
                            <p className="mt-1 text-5xl font-black tracking-tight tabular-nums sm:text-6xl">
                                {formatAngka(aktif.skor_total)}
                                <span className="ml-1 text-base font-semibold text-white/70">/ 100</span>
                            </p>
                            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/20" role="progressbar"
                                aria-label={`Skor SDGs Desa ${aktif.tahun}`} aria-valuenow={aktif.skor_total} aria-valuemin={0} aria-valuemax={100}>
                                <motion.div
                                    key={aktif.tahun}
                                    className="h-full rounded-full bg-white"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${Math.min(100, aktif.skor_total)}%` }}
                                    transition={{ duration: 0.8, ease: 'easeOut' }}
                                />
                            </div>
                            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/80">
                                {selisih !== null && (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 font-bold text-white">
                                        <i className={`bx ${selisih > 0 ? 'bx-trending-up' : selisih < 0 ? 'bx-trending-down' : 'bx-minus'}`} aria-hidden="true" />
                                        {selisih > 0 ? '+' : ''}{formatAngka(selisih)} poin dari {lalu.tahun}
                                    </span>
                                )}
                                {aktif.tanggal_pemutakhiran && <span>Dimutakhirkan {formatTanggal(aktif.tanggal_pemutakhiran)}</span>}
                                <span>Sumber: SDGs Desa Kemendesa PDTT</span>
                            </div>
                        </div>
                    )}
                </div>

                <img src="/img/Infografis.webp" alt="" className="mx-auto hidden max-h-80 w-full max-w-sm object-contain drop-shadow-xl lg:block" />
            </div>
        </section>
    );
};
export default HeroSdgs;
