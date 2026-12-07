import { Line, Radar } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import { WARNA } from '../../../../features/infografis/kartu';
import { formatAngka, labelBaris } from '../../../../features/indeks_desa/utils/indeksDesa';
import { angka1, WARNA_STATUS } from './umum';

const Kartu = ({ judul, sub, children, className = '' }) => (
    <div className={`rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-6 ${className}`}>
        <h3 className="font-bold text-slate-800">{judul}</h3>
        <p className="text-xs text-slate-500 sm:text-sm">{sub}</p>
        {children}
    </div>
);

export const RadarDimensi = ({ rekap, rekapLalu, tahun, tahunLalu }) => {
    const datasets = [{
        label: `${tahun}`, data: rekap.map((d) => d.persen),
        borderColor: WARNA.L, backgroundColor: `${WARNA.L}33`, borderWidth: 2, pointRadius: 4, pointBackgroundColor: WARNA.L, pointBorderColor: '#fff',
    }];
    if (rekapLalu) datasets.push({
        label: `${tahunLalu}`, data: rekapLalu.map((d) => d.persen),
        borderColor: WARNA.P, backgroundColor: `${WARNA.P}14`, borderWidth: 2, borderDash: [5, 4], pointRadius: 3, pointBackgroundColor: WARNA.P, pointBorderColor: '#fff',
    });
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: datasets.length > 1, position: 'bottom', labels: { usePointStyle: true, padding: 16 } },
            tooltip: { callbacks: { title: (c) => rekap[c[0].dataIndex].nama, label: (c) => `${c.dataset.label}: ${angka1(c.parsed.r)}%` } },
        },
        scales: {
            r: {
                min: 0, max: 100,
                ticks: { stepSize: 25, backdropColor: 'transparent', color: '#94a3b8', callback: (v) => `${v}%` },
                grid: { color: '#ece7e1' }, angleLines: { color: '#ece7e1' },
                pointLabels: { color: '#475569', font: { size: 11, weight: '600' } },
            },
        },
    };
    return (
        <Kartu judul="Capaian 6 Dimensi" sub={rekapLalu ? `Tahun ${tahun} dibanding ${tahunLalu}` : `Persentase capaian tahun ${tahun}`}>
            <div className="mt-4 h-80">
                <Radar data={{ labels: rekap.map((d) => labelBaris(d.nama)), datasets }} options={options} role="img"
                    aria-label={`Capaian dimensi tahun ${tahun}: ${rekap.map((d) => `${d.nama} ${angka1(d.persen)}%`).join(', ')}`} />
            </div>
        </Kartu>
    );
};

// pita latar per rentang status agar terlihat kapan nilai naik kelas
const pitaStatus = (daftarStatus) => ({
    id: 'pitaStatus',
    beforeDatasetsDraw(chart) {
        const { ctx, chartArea: a, scales: { y } } = chart;
        ctx.save();
        daftarStatus.forEach((s) => {
            const atas = y.getPixelForValue(Math.min(100, Number(s.nilai_max)));
            const bawah = y.getPixelForValue(Number(s.nilai_min));
            ctx.fillStyle = `${WARNA_STATUS[s.peringkat]}12`;
            ctx.fillRect(a.left, atas, a.right - a.left, bawah - atas);
        });
        ctx.restore();
    },
});

export const TrenIndeks = ({ indeksDesa, daftarStatus, tahun }) => {
    const statusTahun = (v) => daftarStatus.find((s) => s.id === v.status_id);
    const data = {
        labels: indeksDesa.map((v) => v.tahun),
        datasets: [{
            label: 'Nilai Indeks Desa',
            data: indeksDesa.map((v) => v.nilai_indeks),
            borderColor: WARNA.L, backgroundColor: `${WARNA.L}22`, fill: true, tension: 0.35, borderWidth: 2.5,
            pointRadius: indeksDesa.map((v) => (v.tahun === tahun ? 7 : 4)),
            pointBackgroundColor: indeksDesa.map((v) => (v.tahun === tahun ? WARNA.P : WARNA.L)),
            pointBorderColor: '#fff', pointBorderWidth: 2, pointHitRadius: 16,
        }],
    };
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    title: (c) => `Tahun ${c[0].label}`,
                    label: (c) => `Nilai: ${formatAngka(c.parsed.y)}`,
                    afterLabel: (c) => `Status: ${statusTahun(indeksDesa[c.dataIndex])?.nama ?? '-'}`,
                },
            },
        },
        scales: {
            y: { min: 0, max: 100, ticks: { stepSize: 20, color: '#94a3b8' }, grid: { color: '#f1f5f9' }, border: { display: false } },
            x: { grid: { display: false }, ticks: { font: { weight: 'bold' } } },
        },
    };
    return (
        <Kartu judul="Nilai Indeks dari Tahun ke Tahun" sub="Latar berwarna menandai rentang tiap status desa">
            <div className="mt-4 h-72">
                <Line data={data} options={options} plugins={[pitaStatus(daftarStatus)]} role="img"
                    aria-label={`Tren nilai Indeks Desa: ${indeksDesa.map((v) => `${v.tahun} ${formatAngka(v.nilai_indeks)}`).join(', ')}`} />
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
                {daftarStatus.map((s) => (
                    <li key={s.id} className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: WARNA_STATUS[s.peringkat] }} />{s.nama}
                    </li>
                ))}
            </ul>
            {indeksDesa.length === 1 && <p className="mt-2 text-xs text-slate-400">Tren akan terlihat setelah ada data lebih dari satu tahun.</p>}
        </Kartu>
    );
};

// komposisi: tiap dimensi menyumbang (skor ÷ total skor maks × 100) poin; jumlahnya = nilai indeks
export const KomposisiIndeks = ({ rekap, totalMaks, nilai, tahun }) => (
    <Kartu judul={`Komposisi Pembentuk Nilai Indeks ${tahun}`} sub={`Sumbangan tiap dimensi terhadap nilai ${formatAngka(nilai)} dari 100`} className="mt-6">
        <div className="mt-5 flex h-6 overflow-hidden rounded-full bg-slate-100" role="img"
            aria-label={rekap.map((d) => `${d.nama} ${angka1((d.skor / totalMaks) * 100)} poin`).join(', ')}>
            {rekap.map((d, i) => (
                <motion.div key={d.id} className="h-full first:rounded-l-full" style={{ backgroundColor: d.warna }}
                    initial={{ width: 0 }} whileInView={{ width: `${(d.skor / totalMaks) * 100}%` }} viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }} />
            ))}
        </div>
        <div className="mt-1 flex justify-between text-[10px] font-semibold text-slate-400"><span>0</span><span>100</span></div>
        <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {rekap.map((d) => (
                <li key={d.id} className="flex items-center gap-3 rounded-2xl bg-bg px-3.5 py-2.5">
                    <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: d.warna }} />
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-700" title={d.nama}>{d.nama}</span>
                    <span className="shrink-0 text-right">
                        <b className="block text-sm text-slate-900 tabular-nums">{angka1((d.skor / totalMaks) * 100)}</b>
                        <span className="text-[10px] text-slate-500 tabular-nums">{d.skor} poin</span>
                    </span>
                </li>
            ))}
        </ul>
    </Kartu>
);
