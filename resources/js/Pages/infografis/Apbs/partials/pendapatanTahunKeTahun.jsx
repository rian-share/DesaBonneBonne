import { Bar, Line } from 'react-chartjs-2';
import { rupiah } from '../../../../features/infografis/kartu';
import { WARNA_MASUK, KARTU, WARNA_KELUAR, opsiBatang } from './umum';

// HP: grafik area, desktop: grafik batang (tata letak asli halaman ini)
const PendapatanTahunKeTahun = ({ apbdes }) => {
    const labels = apbdes.map((a) => a.ringkasan.tahun);
    const pendapatan = apbdes.map((a) => a.ringkasan.pendapatan);
    const belanja = apbdes.map((a) => a.ringkasan.belanja);
    const ringkas = apbdes.map((a) => `${a.ringkasan.tahun}: pendapatan ${rupiah(a.ringkasan.pendapatan)}, belanja ${rupiah(a.ringkasan.belanja)}`).join('; ');

    const area = {
        labels,
        datasets: [
            // tidak ditumpuk (stacked) agar tinggi area belanja = nilai belanja sebenarnya
            { label: 'Pendapatan', data: pendapatan, fill: 'origin', backgroundColor: `${WARNA_MASUK}cc`, borderColor: 'transparent', pointRadius: 0, tension: 0.45 },
            { label: 'Belanja', data: belanja, fill: 'origin', backgroundColor: `${WARNA_KELUAR}aa`, borderColor: 'transparent', pointRadius: 0, tension: 0.45 },
        ],
    };
    const opsiArea = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: { mode: 'index', intersect: false, callbacks: { label: (c) => `${c.dataset.label}: ${rupiah(c.raw)}` } },
        },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#666666', font: { size: 11, weight: '600' } }, border: { display: true, color: '#cbd5e1' } },
            y: { display: false, beginAtZero: true },
        },
    };
    const batang = {
        labels,
        datasets: [
            { label: 'Pendapatan', data: pendapatan, backgroundColor: WARNA_MASUK, borderRadius: 6, borderSkipped: false, barPercentage: 0.7, categoryPercentage: 0.6 },
            { label: 'Belanja', data: belanja, backgroundColor: WARNA_KELUAR, borderRadius: 6, borderSkipped: false, barPercentage: 0.7, categoryPercentage: 0.6 },
        ],
    };
    const opsiBatangTahun = { ...opsiBatang, scales: { ...opsiBatang.scales, x: { grid: { display: false }, ticks: { color: '#6b7280', font: { weight: 'bold', size: 12 } } } } };

    return (
        <>
            <div className={`${KARTU} mt-10 md:hidden`}>
                <h2 className="mb-6 text-center text-lg font-extrabold leading-snug text-primary">
                    Pendapatan dan Belanja Desa
                    <br />
                    dari Tahun ke Tahun
                </h2>
                <div className="relative h-[220px] w-full">
                    <Line data={area} options={opsiArea} role="img" aria-label={ringkas} />
                </div>
                <div className="mt-3 flex items-center justify-center gap-5 text-xs font-semibold text-gray-700">
                    <div className="flex items-center gap-1.5"><span className="inline-block h-3.5 w-3.5 rounded-full border-2 bg-white" style={{ borderColor: WARNA_MASUK }} /><span>Pendapatan</span></div>
                    <div className="flex items-center gap-1.5"><span className="inline-block h-3.5 w-3.5 rounded-full border-2 bg-white" style={{ borderColor: WARNA_KELUAR }} /><span>Belanja</span></div>
                </div>
            </div>
            <div className={`${KARTU} mt-10 hidden flex-col items-center md:flex`}>
                <h2 className="mb-6 w-full text-left text-xl font-extrabold leading-snug text-primary md:text-2xl">
                    Pendapatan dan Belanja Desa dari Tahun ke Tahun
                </h2>
                <div className="relative aspect-[16/9] w-full md:aspect-[2/1]">
                    <Bar data={batang} options={opsiBatangTahun} role="img" aria-label={ringkas} />
                </div>
            </div>
        </>
    );
};
export default PendapatanTahunKeTahun;
