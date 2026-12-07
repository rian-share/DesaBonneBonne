import { motion } from 'framer-motion';
import { angka1, Selisih } from './umum';

// 6 dimensi: capaian (%), skor/maks, kontribusi terhadap nilai indeks, perubahan dari tahun lalu
const KartuDimensi = ({ rekap, rekapLalu, totalMaks, tahunLalu }) => (
    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rekap.map((d, i) => (
            <motion.article
                key={d.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
                <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-10" style={{ backgroundColor: d.warna }} aria-hidden="true" />
                <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-2xl text-white shadow-sm" style={{ backgroundColor: d.warna }}>
                        <i className={`bx ${d.ikon}`} aria-hidden="true" />
                    </span>
                    {rekapLalu && <Selisih nilai={d.persen - rekapLalu[i].persen} satuan="%" className="mt-1" />}
                </div>
                <h3 className="mt-3 font-bold leading-snug text-slate-800">{d.nama}</h3>
                <p className="mt-1 text-3xl font-black tracking-tight text-slate-900 tabular-nums">
                    {angka1(d.persen)}<span className="text-base font-bold text-slate-400">%</span>
                </p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar"
                    aria-label={`Capaian ${d.nama}`} aria-valuenow={Math.round(d.persen)} aria-valuemin={0} aria-valuemax={100}>
                    <motion.div className="h-full rounded-full" style={{ backgroundColor: d.warna }}
                        initial={{ width: 0 }} whileInView={{ width: `${d.persen}%` }} viewport={{ once: true }} transition={{ duration: 0.8, ease: 'easeOut' }} />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                    <span><b className="text-slate-700 tabular-nums">{d.skor}</b> / {d.skor_maks} poin</span>
                    <span title="Sumbangan dimensi ini terhadap nilai indeks">Kontribusi <b className="text-slate-700 tabular-nums">{angka1((d.skor / totalMaks) * 100)}</b></span>
                </div>
                {rekapLalu && <p className="sr-only">Perubahan capaian dibanding tahun {tahunLalu}</p>}
            </motion.article>
        ))}
    </div>
);
export default KartuDimensi;
