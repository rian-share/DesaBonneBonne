import { Doughnut } from 'react-chartjs-2';
import { Bagian, WARNA, angka, persen } from '../../../../features/infografis/kartu';

const Dusun = ({ dusun, total }) => {
    const warna = dusun.map((_, i) => WARNA.seri[i % WARNA.seri.length]);
    const data = {
        labels: dusun.map((d) => d.label),
        datasets: [{ data: dusun.map((d) => d.jumlah), backgroundColor: warna, borderColor: '#fff', borderWidth: 3 }],
    };
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (c) => `${c.label}: ${angka(c.raw)} jiwa (${persen(c.raw, total)})` } },
        },
    };

    return (
        <Bagian judul="Berdasarkan Dusun" sub="Sebaran penduduk di setiap dusun">
            {dusun.length === 0 ? (
                <p className="py-10 text-center text-sm font-semibold text-slate-500">Belum ada data dusun</p>
            ) : (
                <div className="grid items-center gap-6 sm:grid-cols-2">
                    <div className="relative mx-auto h-60 w-60">
                        <Doughnut data={data} options={options} aria-label="Grafik sebaran penduduk per dusun" role="img" />
                        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
                            <div>
                                <p className="text-2xl font-bold text-slate-800">{angka(total)}</p>
                                <p className="text-xs font-semibold text-slate-500">jiwa</p>
                            </div>
                        </div>
                    </div>
                    <ul className="space-y-2.5">
                        {dusun.map((d, i) => (
                            <li key={d.label} className="flex items-center gap-3 rounded-xl bg-bg px-3 py-2.5">
                                <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: warna[i] }} />
                                <span className="flex-1 text-sm font-semibold text-slate-700">Dusun {d.label}</span>
                                <span className="text-right text-sm">
                                    <b className="text-slate-800">{angka(d.jumlah)}</b>
                                    <span className="ml-1 text-xs text-slate-500">({persen(d.jumlah, total)})</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </Bagian>
    );
};
export default Dusun;
