import { AnimatePresence, motion } from 'framer-motion';
import { useId, useState } from 'react';
import { formatAngka, gayaStatus } from '../../../../features/indeks_desa/utils/indeksDesa';
import { angka1, Selisih } from './umum';

const Akordeon = ({ d, dLalu, awalBuka }) => {
    const [buka, setBuka] = useState(awalBuka);
    const id = useId();
    return (
        <div className={`overflow-hidden rounded-2xl bg-white ring-1 transition ${buka ? 'shadow-md ring-black/10' : 'shadow-sm ring-black/5'}`}>
            <button type="button" onClick={() => setBuka(!buka)} aria-expanded={buka} aria-controls={id}
                className="flex w-full cursor-pointer items-center gap-3 p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xl text-white" style={{ backgroundColor: d.warna }}>
                    <i className={`bx ${d.ikon}`} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block font-bold text-slate-800">{d.nama}</span>
                    <span className="text-xs text-slate-500">{d.sub.length} sub-dimensi · {d.skor} / {d.skor_maks} poin</span>
                </span>
                <span className="hidden w-40 shrink-0 sm:block">
                    <span className="block h-2 overflow-hidden rounded-full bg-slate-100">
                        <span className="block h-full rounded-full" style={{ width: `${d.persen}%`, backgroundColor: d.warna }} />
                    </span>
                </span>
                <span className="w-14 shrink-0 text-right text-lg font-black text-slate-900 tabular-nums">{angka1(d.persen)}%</span>
                <motion.i animate={{ rotate: buka ? 180 : 0 }} transition={{ duration: 0.3 }} className="bx bx-chevron-down shrink-0 text-2xl text-slate-400" aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
                {buka && (
                    <motion.div id={id} key="isi" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }} className="overflow-hidden">
                        <ul className="divide-y divide-slate-100 border-t border-slate-100 px-4 pb-2">
                            {d.sub.map((s, i) => {
                                const kurang = s.skor_maks - s.skor;
                                return (
                                    <li key={s.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3.5 sm:grid-cols-[minmax(0,1fr)_12rem_auto]">
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-slate-700">
                                                <span className="mr-1.5 text-[11px] font-bold text-slate-400">{s.kode}</span>{s.nama}
                                            </p>
                                            <p className="mt-0.5 text-xs text-slate-500">
                                                {kurang > 0 ? <>Kurang <b className="text-slate-700">{kurang}</b> poin dari maksimal</> : <span className="font-bold text-emerald-700">Optimal, skor maksimal tercapai</span>}
                                            </p>
                                        </div>
                                        <div className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-1 sm:col-start-2">
                                            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                                <motion.div className="h-full rounded-full" style={{ backgroundColor: d.warna }}
                                                    initial={{ width: 0 }} animate={{ width: `${s.persen}%` }} transition={{ duration: 0.6, delay: i * 0.05 }} />
                                            </div>
                                        </div>
                                        <div className="text-right sm:col-start-3 sm:row-start-1">
                                            <p className="text-sm font-black text-slate-900 tabular-nums">{s.skor}<span className="font-semibold text-slate-400"> / {s.skor_maks}</span></p>
                                            <div className="mt-0.5 flex items-center justify-end gap-1.5">
                                                <span className="text-[11px] font-semibold text-slate-500 tabular-nums">{angka1(s.persen)}%</span>
                                                {dLalu && <Selisih nilai={s.skor - dLalu.sub[i].skor} />}
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// rincian 13 sub-dimensi per dimensi + ringkasan total di bawahnya
const RincianDimensi = ({ rekap, rekapLalu, aktif, status, totalSkor, totalMaks, tahunLalu }) => (
    <section className="mt-10">
        <div className="text-center">
            <h2 className="text-xl font-bold text-primary sm:text-2xl lg:text-3xl">Rincian Skor Dimensi & Sub-Dimensi {aktif.tahun}</h2>
            <p className="mt-1 text-sm font-medium text-slate-500 sm:text-base">
                {rekap.length} dimensi dan {rekap.reduce((a, d) => a + d.sub.length, 0)} sub-dimensi penyusun Indeks Desa
                {rekapLalu ? `, beserta perubahan skor dari tahun ${tahunLalu}` : ''}
            </p>
        </div>
        <div className="mt-5 space-y-3">
            {rekap.map((d, i) => <Akordeon key={`${aktif.tahun}-${d.id}`} d={d} dLalu={rekapLalu?.[i]} awalBuka={i === 0} />)}
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-primary p-5 text-white shadow-lg shadow-primary/20 sm:grid-cols-3">
            <div><p className="text-xs uppercase tracking-wider text-white/75">Total Skor</p><p className="text-2xl font-black tabular-nums">{totalSkor} <span className="text-sm font-semibold text-white/70">/ {totalMaks} poin</span></p></div>
            <div><p className="text-xs uppercase tracking-wider text-white/75">Nilai Indeks Desa</p><p className="text-2xl font-black tabular-nums">{formatAngka(aktif.nilai_indeks)}</p></div>
            <div>
                <p className="text-xs uppercase tracking-wider text-white/75">Status</p>
                <span className={`mt-1 inline-block rounded-full px-3 py-1 text-sm font-black ring-1 ${gayaStatus(status?.peringkat)}`}>Desa {status?.nama ?? '-'}</span>
            </div>
        </div>
    </section>
);
export default RincianDimensi;
