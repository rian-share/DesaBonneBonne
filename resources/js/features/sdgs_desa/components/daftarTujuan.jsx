import { formatAngka } from '../../indeks_desa/utils/indeksDesa';
import { gambarTujuan, gayaSelisih } from '../utils/sdgsDesa';

// rincian 18 tujuan tahun terpilih beserta selisih terhadap tahun sebelumnya
const DaftarTujuan = ({ aktif, lalu, tujuan }) => (
    <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xs p-5 sm:p-6">
        <div className="mb-4">
            <h2 className="text-base font-black text-stone-900">Skor per Tujuan {aktif.tahun}</h2>
            <p className="text-xs text-stone-500">{lalu ? `Perubahan dibanding tahun ${lalu.tahun}` : 'Skor 0–100 tiap tujuan SDGs Desa'}</p>
        </div>
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-1 divide-y divide-stone-100 lg:divide-y-0">
            {Object.entries(tujuan).map(([no, nama]) => {
                const skor = Number(aktif.skor[no] ?? 0);
                const selisih = lalu ? skor - Number(lalu.skor[no] ?? 0) : null;
                return (
                    <li key={no} className="flex items-center gap-3 py-2.5">
                        <img src={gambarTujuan(no)} alt="" className="w-11 h-11 rounded-xl object-cover shrink-0" />
                        <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-3">
                                <p className="min-w-0 truncate text-xs sm:text-sm font-bold text-stone-700" title={nama}>{no}. {nama}</p>
                                <p className="shrink-0 text-sm font-black text-stone-900 tabular-nums">{formatAngka(skor)}</p>
                            </div>
                            <div className="mt-1.5 flex items-center gap-2">
                                <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100">
                                    <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, skor)}%` }} />
                                </div>
                                {selisih !== null && (
                                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black tabular-nums ${gayaSelisih(selisih)}`}>
                                        {selisih > 0 ? '+' : ''}{formatAngka(selisih)}
                                    </span>
                                )}
                            </div>
                        </div>
                    </li>
                );
            })}
        </ul>
    </div>
);

export default DaftarTujuan;
