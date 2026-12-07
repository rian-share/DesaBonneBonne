import { Bar, Doughnut } from 'react-chartjs-2';
import { WARNA, angka, persen } from '../../../../features/infografis/kartu';
import { pecahLabel } from '../../Apbs/partials/umum';
import { Kartu, warnaKe } from './umum';

const sumbu = { grid: { color: '#f1f5f9' }, border: { display: false }, ticks: { precision: 0, color: '#94a3b8' }, beginAtZero: true };

export const PenerimaKuota = ({ program }) => {
    const data = {
        labels: program.map((p) => pecahLabel(p.nama_program)),
        datasets: [
            { label: 'Penerima', data: program.map((p) => p.penerima), backgroundColor: WARNA.L, borderRadius: 6, barPercentage: 0.8, categoryPercentage: 0.7 },
            { label: 'Kuota', data: program.map((p) => p.kuota), backgroundColor: `${WARNA.P}80`, borderRadius: 6, barPercentage: 0.8, categoryPercentage: 0.7 },
        ],
    };
    const options = {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom', labels: { usePointStyle: true, padding: 16 } },
            tooltip: { callbacks: { title: (c) => program[c[0].dataIndex].nama_program, label: (c) => `${c.dataset.label}: ${c.raw ?? 'tanpa batas'}` } },
        },
        scales: { x: sumbu, y: { grid: { display: false }, ticks: { color: '#475569', font: { size: 11 } } } },
    };
    return (
        <Kartu judul="Penerima dan Kuota per Program" sub="Jumlah penerima yang sudah ditetapkan dibanding kuota">
            <div className="mt-4" style={{ height: Math.max(260, program.length * 62 + 50) }}>
                <Bar data={data} options={options} role="img"
                    aria-label={`Penerima dan kuota: ${program.map((p) => `${p.nama_program} ${p.penerima} dari ${p.kuota ?? 'tanpa batas'}`).join(', ')}`} />
            </div>
        </Kartu>
    );
};

export const SebaranDusun = ({ dusun }) => {
    const data = {
        labels: dusun.map((d) => d.dusun),
        datasets: [
            { label: 'KK penerima', data: dusun.map((d) => d.kk_penerima), backgroundColor: WARNA.L, borderRadius: 6, maxBarThickness: 56 },
            { label: 'KK lainnya', data: dusun.map((d) => Math.max(0, d.total_kk - d.kk_penerima)), backgroundColor: '#e9e3dc', borderRadius: 6, maxBarThickness: 56 },
        ],
    };
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
            legend: { position: 'bottom', labels: { usePointStyle: true, padding: 16 } },
            tooltip: {
                callbacks: {
                    title: (c) => `Dusun ${c[0].label}`,
                    label: (c) => `${c.dataset.label}: ${angka(c.raw)} KK`,
                    footer: (c) => `${persen(dusun[c[0].dataIndex].kk_penerima, dusun[c[0].dataIndex].total_kk)} KK menerima bansos`,
                },
            },
        },
        scales: { x: { stacked: true, grid: { display: false }, ticks: { font: { weight: 'bold' } } }, y: { ...sumbu, stacked: true } },
    };
    return (
        <Kartu judul="Sebaran KK Penerima per Dusun" sub="Kartu keluarga penerima dibanding seluruh KK di tiap dusun">
            <div className="mt-4 h-72">
                <Bar data={data} options={options} role="img"
                    aria-label={`KK penerima per dusun: ${dusun.map((d) => `${d.dusun} ${d.kk_penerima} dari ${d.total_kk}`).join(', ')}`} />
            </div>
        </Kartu>
    );
};

// donat + daftar keterangan (pola sama dengan infografis penduduk)
export const Donat = ({ judul, sub, data, satuan }) => {
    const total = data.reduce((a, d) => a + d.nilai, 0);
    const chart = {
        labels: data.map((d) => d.label),
        datasets: [{ data: data.map((d) => d.nilai), backgroundColor: data.map((_, i) => warnaKe(i)), borderColor: '#fff', borderWidth: 3 }],
    };
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '64%',
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => `${c.label}: ${angka(c.raw)} ${satuan} (${persen(c.raw, total)})` } } },
    };
    return (
        <Kartu judul={judul} sub={sub}>
            <div className="mt-4 grid items-center gap-6 sm:grid-cols-2">
                <div className="relative mx-auto h-52 w-52">
                    <Doughnut data={chart} options={options} role="img" aria-label={`${judul}: ${data.map((d) => `${d.label} ${d.nilai}`).join(', ')}`} />
                    <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
                        <div><p className="text-2xl font-black text-slate-800 tabular-nums">{angka(total)}</p><p className="text-xs font-semibold text-slate-500">{satuan}</p></div>
                    </div>
                </div>
                <ul className="space-y-2.5">
                    {data.map((d, i) => (
                        <li key={d.label} className="flex items-center gap-3 rounded-xl bg-bg px-3 py-2.5">
                            <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: warnaKe(i) }} />
                            <span className="min-w-0 flex-1 text-sm font-semibold text-slate-700">{d.label}</span>
                            <span className="shrink-0 text-right text-sm">
                                <b className="text-slate-800 tabular-nums">{angka(d.nilai)}</b>
                                <span className="ml-1 text-xs text-slate-500">({persen(d.nilai, total)})</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </Kartu>
    );
};
