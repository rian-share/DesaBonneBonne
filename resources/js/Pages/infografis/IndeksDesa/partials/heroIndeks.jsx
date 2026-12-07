import { Doughnut } from 'react-chartjs-2';
import { WARNA } from '../../../../features/infografis/kartu';
import { formatAngka, formatTanggal, gayaStatus } from '../../../../features/indeks_desa/utils/indeksDesa';
import PilihTahun from '../../../../features/infografis/pilihTahun';

const IDENTITAS = [
    ['Kode Desa', '76.02.04.1004'],
    ['Kecamatan', 'Mapilli'],
    ['Kabupaten', 'Polewali Mandar'],
    ['Provinsi', 'Sulawesi Barat'],
];

// gauge setengah lingkaran 0-100
const Gauge = ({ nilai, status }) => {
    const data = {
        datasets: [{ data: [nilai, Math.max(0, 100 - nilai)], backgroundColor: [WARNA.L, '#efe9e2'], borderWidth: 0, borderRadius: 8 }],
    };
    const options = {
        rotation: -90,
        circumference: 180,
        cutout: '78%',
        responsive: true,
        maintainAspectRatio: false,
        animation: { animateRotate: true, duration: 900 },
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
    };
    return (
        <div className="relative mx-auto w-full max-w-xs">
            <div className="h-40 sm:h-44">
                <Doughnut data={data} options={options} role="img" aria-label={`Nilai Indeks Desa ${formatAngka(nilai)} dari 100, status ${status?.nama ?? '-'}`} />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-1 text-center">
                <p className="text-4xl font-black tracking-tight text-slate-900 tabular-nums sm:text-5xl">{formatAngka(nilai)}</p>
                <p className="text-xs font-semibold text-slate-500">dari 100</p>
            </div>
            <div className="mt-1 flex justify-between px-3 text-[10px] font-semibold text-slate-400"><span>0</span><span>100</span></div>
        </div>
    );
};

const HeroIndeks = ({ aktif, status, daftarTahun, setTahun }) => (
    <section className="relative mt-6 overflow-hidden rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_360px]">
            <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                        </span>
                        {aktif?.tanggal_pemutakhiran ? `Pemutakhiran ${formatTanggal(aktif.tanggal_pemutakhiran)}` : 'Permendesa PDTT No. 9 Tahun 2024'}
                    </span>
                    {aktif && daftarTahun.length > 1 && (
                        <PilihTahun daftarTahun={daftarTahun} tahun={aktif.tahun} setTahun={setTahun} className="w-40" kelasTombol="bg-primary px-3 py-2 shadow-md shadow-primary/20" />
                    )}
                </div>
                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl">
                    Indeks Desa {aktif?.tahun ?? ''}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                    Indeks Desa adalah alat ukur komposit untuk menetapkan status kemajuan dan kemandirian desa melalui enam
                    dimensi: layanan dasar, sosial, ekonomi, lingkungan, aksesibilitas, dan tata kelola pemerintahan desa.
                </p>
                <dl className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {IDENTITAS.map(([label, nilai]) => (
                        <div key={label} className="rounded-2xl bg-bg px-3.5 py-2.5 ring-1 ring-black/5">
                            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{label}</dt>
                            <dd className="mt-0.5 text-sm font-bold text-slate-800">{nilai}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            {aktif && (
                <div className="rounded-3xl bg-bg/70 p-5 text-center ring-1 ring-black/5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Nilai Indeks Desa {aktif.tahun}</p>
                    <Gauge nilai={aktif.nilai_indeks} status={status} />
                    <span className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-black ring-1 ${gayaStatus(status?.peringkat)}`}>
                        <i className="bx bxs-badge-check" aria-hidden="true" /> Desa {status?.nama ?? '-'}
                    </span>
                    {status && <p className="mt-2 text-xs text-slate-500">Tingkat kemandirian: <b className="text-slate-700">{status.tingkat_kemandirian}</b></p>}
                </div>
            )}
        </div>
    </section>
);
export default HeroIndeks;
