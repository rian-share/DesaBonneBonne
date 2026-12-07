import { Bar } from 'react-chartjs-2';
import { Bagian, WARNA, angka } from '../../../../features/infografis/kartu';

// piramida penduduk: laki-laki dibuat negatif agar batangnya ke kiri, label tetap ditampilkan positif
const KelompokUmur = ({ umur }) => {
    const urut = [...umur].reverse(); // umur tertua di atas
    const maks = Math.max(1, ...umur.flatMap((u) => [u.L, u.P]));
    const terbanyak = umur.reduce((a, b) => (b.L + b.P > a.L + a.P ? b : a), umur[0]);

    const data = {
        labels: urut.map((u) => u.label),
        datasets: [
            { label: 'Laki-Laki', data: urut.map((u) => -u.L), backgroundColor: WARNA.L, borderRadius: 4, barPercentage: 0.9, categoryPercentage: 0.9 },
            { label: 'Perempuan', data: urut.map((u) => u.P), backgroundColor: WARNA.P, borderRadius: 4, barPercentage: 0.9, categoryPercentage: 0.9 },
        ],
    };
    const options = {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom', labels: { usePointStyle: true, pointStyle: 'rectRounded' } },
            tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${angka(Math.abs(c.raw))} jiwa` } },
        },
        scales: {
            x: { stacked: true, min: -maks, max: maks, ticks: { callback: (v) => Math.abs(v), precision: 0 }, grid: { color: '#f1f5f9' } },
            y: { stacked: true, grid: { display: false } },
        },
    };

    return (
        <Bagian judul="Berdasarkan Kelompok Umur" sub="Piramida penduduk per kelompok umur lima tahunan">
            <div className="h-[520px]">
                <Bar data={data} options={options} aria-label="Grafik piramida penduduk berdasarkan kelompok umur dan jenis kelamin" role="img" />
            </div>
            {terbanyak.L + terbanyak.P > 0 && (
                <p className="mt-4 rounded-2xl bg-primary/10 px-4 py-3 text-center text-sm text-slate-700">
                    Kelompok umur terbanyak adalah <b className="text-primary">{terbanyak.label} tahun</b> dengan{' '}
                    <b>{angka(terbanyak.L + terbanyak.P)} jiwa</b> ({angka(terbanyak.L)} laki-laki, {angka(terbanyak.P)} perempuan).
                </p>
            )}
        </Bagian>
    );
};
export default KelompokUmur;
