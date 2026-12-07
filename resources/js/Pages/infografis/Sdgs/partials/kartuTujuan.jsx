import { motion } from 'framer-motion';
import { formatAngka } from '../../../../features/indeks_desa/utils/indeksDesa';
import { gambarTujuan, gayaSelisih } from '../../../../features/sdgs_desa/utils/sdgsDesa';

// satu tujuan SDGs: ikon resmi, nama, skor 0-100 + batang capaian, selisih terhadap tahun sebelumnya
const KartuTujuan = ({ no, nama, skor, selisih }) => (
    <article className="group flex flex-col rounded-2xl bg-white p-4 shadow-md ring-1 ring-black/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">
        <div className="flex items-start gap-3.5">
            <img src={gambarTujuan(no)} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-xl object-cover sm:h-[72px] sm:w-[72px]" />
            <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-primary/80">Tujuan {no}</p>
                <h3 className="mt-0.5 text-sm font-bold leading-snug text-slate-800 sm:text-base">{nama}</h3>
            </div>
        </div>
        <div className="mt-auto pt-4">
            <div className="flex items-end justify-between gap-2">
                <p className="text-3xl font-black tracking-tight text-slate-900 tabular-nums">
                    {formatAngka(skor)}
                    <span className="ml-0.5 text-xs font-semibold text-slate-400">/ 100</span>
                </p>
                {selisih !== null && (
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${gayaSelisih(selisih)}`}
                        title="Perubahan dibanding tahun sebelumnya">
                        {selisih > 0 ? '+' : ''}{formatAngka(selisih)}
                    </span>
                )}
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar"
                aria-label={`Skor ${nama}`} aria-valuenow={skor} aria-valuemin={0} aria-valuemax={100}>
                <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(100, skor)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                />
            </div>
        </div>
    </article>
);
export default KartuTujuan;
