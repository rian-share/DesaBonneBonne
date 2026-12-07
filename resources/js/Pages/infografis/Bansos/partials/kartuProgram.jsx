import { motion } from 'framer-motion';
import { angka } from '../../../../features/infografis/kartu';
import { ikonProgram, warnaKe } from './umum';

// kartu per program: penerima terdaftar dibanding kuota
const KartuProgram = ({ program }) => (
    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {program.map((p, i) => {
            const isi = p.kuota ? Math.min(100, (p.penerima / p.kuota) * 100) : 0;
            const penuh = p.kuota && p.penerima >= p.kuota;
            return (
                <motion.article
                    key={p.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.05 }}
                    className="relative flex flex-col overflow-hidden rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                    <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-10" style={{ backgroundColor: warnaKe(i) }} aria-hidden="true" />
                    <div className="flex items-start justify-between gap-3">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-2xl text-white shadow-sm" style={{ backgroundColor: warnaKe(i) }}>
                            <i className={`bx ${ikonProgram(p.nama_program)}`} aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-bg px-2.5 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-black/5">{p.sumber_dana}</span>
                    </div>
                    <h3 className="mt-3 flex-1 font-bold leading-snug text-slate-800">{p.nama_program}</h3>
                    <p className="mt-2 text-3xl font-black tracking-tight text-slate-900 tabular-nums">
                        {angka(p.penerima)} <span className="text-sm font-semibold text-slate-400">penerima</span>
                    </p>
                    {p.kuota ? (
                        <>
                            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar"
                                aria-label={`Kuota terisi ${p.nama_program}`} aria-valuenow={Math.round(isi)} aria-valuemin={0} aria-valuemax={100}>
                                <motion.div className="h-full rounded-full" style={{ backgroundColor: warnaKe(i) }}
                                    initial={{ width: 0 }} whileInView={{ width: `${isi}%` }} viewport={{ once: true }} transition={{ duration: 0.8, ease: 'easeOut' }} />
                            </div>
                            <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                                <span><b className="text-slate-700 tabular-nums">{angka(p.penerima)}</b> / {angka(p.kuota)} kuota</span>
                                {penuh
                                    ? <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700">Kuota penuh</span>
                                    : <span>Sisa <b className="text-slate-700 tabular-nums">{angka(p.kuota - p.penerima)}</b></span>}
                            </div>
                        </>
                    ) : <p className="mt-2 text-xs text-slate-500">Tanpa batas kuota</p>}
                </motion.article>
            );
        })}
    </div>
);
export default KartuProgram;
