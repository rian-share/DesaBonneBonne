import { Fragment } from 'react';
import { Table2 } from 'lucide-react';
import { formatAngka } from '../utils/indeksDesa';
import KartuGrafik from './kartuGrafik';

const BarCapaian = ({ nilai, warna }) => (
    <div className="flex items-center gap-2 min-w-32">
        <div className="flex-1 bg-stone-100 rounded-full h-2 overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${Math.min(100, nilai)}%`, backgroundColor: warna }} />
        </div>
        <span className="w-12 text-right text-xs font-bold text-stone-700 tabular-nums">{formatAngka(nilai, 1)}%</span>
    </div>
);

const TabelSkor = ({ rekap, tahun }) => {
    const totalSkor = rekap.reduce((a, d) => a + d.skor, 0);
    const totalMaks = rekap.reduce((a, d) => a + d.skor_maks, 0);

    return (
        <KartuGrafik Icon={Table2} title={`Rincian Skor Tahun ${tahun}`} subtitle="Skor setiap dimensi dan sub-dimensi terhadap skor maksimalnya">
            <div className="overflow-x-auto scrollbar-thin -mx-5 sm:-mx-6">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-left text-xs font-bold text-stone-500 border-y border-stone-100 bg-stone-50/60">
                            <th scope="col" className="py-2.5 px-5 sm:px-6">Dimensi / Sub-dimensi</th>
                            <th scope="col" className="py-2.5 px-3 text-right">Skor</th>
                            <th scope="col" className="py-2.5 px-3 text-right">Maks</th>
                            <th scope="col" className="py-2.5 px-5 sm:px-6">Capaian</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rekap.map(d => (
                            <Fragment key={d.id}>
                                <tr className="border-t border-stone-100 bg-stone-50/40">
                                    <th scope="rowgroup" className="py-2.5 px-5 sm:px-6 text-left font-black text-stone-800">
                                        <span className="inline-flex items-center gap-2">
                                            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: d.warna }} />
                                            {d.nama}
                                        </span>
                                    </th>
                                    <td className="py-2.5 px-3 text-right font-black text-stone-800 tabular-nums">{d.skor}</td>
                                    <td className="py-2.5 px-3 text-right font-bold text-stone-500 tabular-nums">{d.skor_maks}</td>
                                    <td className="py-2.5 px-5 sm:px-6"><BarCapaian nilai={d.persen} warna={d.warna} /></td>
                                </tr>
                                {d.sub.map(s => (
                                    <tr key={s.id} className="border-t border-stone-100/70">
                                        <th scope="row" className="py-2 pl-10 sm:pl-12 pr-3 text-left font-medium text-stone-600">{s.nama}</th>
                                        <td className="py-2 px-3 text-right text-stone-700 tabular-nums">{s.skor}</td>
                                        <td className="py-2 px-3 text-right text-stone-400 tabular-nums">{s.skor_maks}</td>
                                        <td className="py-2 px-5 sm:px-6"><BarCapaian nilai={s.persen} warna={d.warna} /></td>
                                    </tr>
                                ))}
                            </Fragment>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr className="border-t-2 border-stone-200">
                            <th scope="row" className="py-3 px-5 sm:px-6 text-left font-black text-stone-900">Total</th>
                            <td className="py-3 px-3 text-right font-black text-stone-900 tabular-nums">{totalSkor}</td>
                            <td className="py-3 px-3 text-right font-bold text-stone-500 tabular-nums">{totalMaks}</td>
                            <td className="py-3 px-5 sm:px-6 text-xs text-stone-500">
                                {formatAngka(totalMaks ? (totalSkor / totalMaks) * 100 : 0, 1)}% dari skor maksimal
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </KartuGrafik>
    );
};

export default TabelSkor;
