import { ArrowDownToLine, ArrowUpToLine, Minus, Target, TrendingDown, TrendingUp } from 'lucide-react';
import { formatAngka, formatTanggal } from '../../indeks_desa/utils/indeksDesa';
import { gambarTujuan, gayaSelisih } from '../utils/sdgsDesa';

const Kartu = ({ Icon, label, children }) => (
    <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xs p-5 flex flex-col gap-3 min-h-40">
        <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0">
                <Icon className="w-4 h-4" />
            </span>
            <p className="text-xs font-bold text-stone-500">{label}</p>
        </div>
        {children}
    </div>
);

const TujuanUnggul = ({ no, nama, skor }) => (
    <div className="flex items-center gap-3 mt-auto">
        <img src={gambarTujuan(no)} alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" />
        <div className="min-w-0">
            <p className="text-2xl font-black text-stone-900 tabular-nums">{formatAngka(skor)}</p>
            <p className="text-xs font-semibold text-stone-500 leading-snug">{no}. {nama}</p>
        </div>
    </div>
);

const RingkasanSdgs = ({ aktif, lalu, tujuan }) => {
    const urut = Object.entries(tujuan)
        .map(([no, nama]) => ({ no, nama, skor: Number(aktif.skor[no] ?? 0) }))
        .sort((a, b) => b.skor - a.skor);
    const selisih = lalu ? aktif.skor_total - lalu.skor_total : null;
    const Tren = selisih > 0 ? TrendingUp : selisih < 0 ? TrendingDown : Minus;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <Kartu Icon={Target} label={`Skor SDGs Desa ${aktif.tahun}`}>
                <p className="text-3xl font-black text-stone-900 tracking-tight tabular-nums">
                    {formatAngka(aktif.skor_total)}
                    <span className="text-sm font-bold text-stone-400"> / 100</span>
                </p>
                <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden" role="progressbar"
                    aria-valuenow={aktif.skor_total} aria-valuemin={0} aria-valuemax={100}>
                    <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min(100, aktif.skor_total)}%` }} />
                </div>
                <p className="text-xs text-stone-500 mt-auto">Dimutakhirkan: {formatTanggal(aktif.tanggal_pemutakhiran)}</p>
            </Kartu>

            <Kartu Icon={Tren} label="Perubahan Skor Total">
                {lalu ? (
                    <>
                        <span className={`self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-black ${gayaSelisih(selisih)}`}>
                            <Tren className="w-4 h-4" />
                            {selisih > 0 ? '+' : ''}{formatAngka(selisih)} poin
                        </span>
                        <p className="text-xs text-stone-500 mt-auto">Dibanding tahun {lalu.tahun} ({formatAngka(lalu.skor_total)})</p>
                    </>
                ) : (
                    <p className="text-xs text-stone-500 mt-auto">Belum ada data tahun sebelumnya untuk dibandingkan.</p>
                )}
            </Kartu>

            <Kartu Icon={ArrowUpToLine} label="Tujuan Tertinggi">
                <TujuanUnggul {...urut[0]} />
            </Kartu>

            <Kartu Icon={ArrowDownToLine} label="Tujuan Terendah">
                <TujuanUnggul {...urut[urut.length - 1]} />
            </Kartu>
        </div>
    );
};

export default RingkasanSdgs;
