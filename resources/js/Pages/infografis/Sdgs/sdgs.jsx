import { Deferred, Head } from '@inertiajs/react';
import { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import MainLayout from '../../../Layouts/mainLayout';
import SecondLayout from '../../../Layouts/secondLayout';
import { Bagian, WARNA } from '../../../features/infografis/kartu';
import { formatAngka } from '../../../features/indeks_desa/utils/indeksDesa';
import { gambarTujuan } from '../../../features/sdgs_desa/utils/sdgsDesa';
import HeroSdgs from './partials/heroSdgs';
import KartuTujuan from './partials/kartuTujuan';
import SkeletonSdgs from './partials/skeletonSdgs';

const Sorotan = ({ label, ikon, children }) => (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-md ring-1 ring-black/5">
        {ikon}
        <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
            {children}
        </div>
    </div>
);

const TrenSdgs = ({ sdgs, tahun }) => {
    const data = {
        labels: sdgs.map((s) => s.tahun),
        datasets: [{
            label: 'Skor SDGs Desa',
            data: sdgs.map((s) => s.skor_total),
            // tahun yang sedang dilihat diberi warna berbeda
            backgroundColor: sdgs.map((s) => (s.tahun === tahun ? WARNA.P : WARNA.L)),
            borderRadius: 8,
            maxBarThickness: 72,
        }],
    };
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => `Skor: ${formatAngka(c.raw)}` } } },
        scales: {
            y: { beginAtZero: true, max: 100, ticks: { stepSize: 20 }, grid: { color: '#f1f5f9' } },
            x: { grid: { display: false }, ticks: { font: { weight: 'bold' } } },
        },
    };
    return (
        <Bagian judul="Skor SDGs Desa dari Tahun ke Tahun" sub="Perkembangan skor total SDGs Desa Bonne-Bonne">
            <div className="h-[280px]">
                <Bar data={data} options={options} role="img"
                    aria-label={`Skor SDGs Desa per tahun: ${sdgs.map((s) => `${s.tahun} ${formatAngka(s.skor_total)}`).join(', ')}`} />
            </div>
        </Bagian>
    );
};

const IsiSdgs = ({ sdgs }) => {
    const [tahun, setTahun] = useState(sdgs.at(-1)?.tahun);
    const posisi = sdgs.findIndex((s) => s.tahun === tahun);
    const aktif = sdgs[posisi];
    const lalu = posisi > 0 ? sdgs[posisi - 1] : null;

    if (!aktif) {
        return (
            <>
                <HeroSdgs daftarTahun={[]} />
                <div className="mt-6 rounded-3xl bg-white px-6 py-16 text-center shadow-lg ring-1 ring-black/5">
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-4xl text-primary">
                        <i className="bx bx-bar-chart-alt-2" aria-hidden="true" />
                    </span>
                    <p className="mt-4 text-lg font-bold text-slate-800">Data SDGs Desa belum tersedia</p>
                    <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">Skor SDGs Desa akan tampil di sini setelah diperbarui oleh pemerintah desa.</p>
                </div>
            </>
        );
    }

    const urut = [...aktif.tujuan].sort((a, b) => b.skor - a.skor);
    const skorLalu = new Map((lalu?.tujuan ?? []).map((t) => [t.no, t.skor]));
    const ikonTujuan = (no) => <img src={gambarTujuan(no)} alt="" className="h-12 w-12 shrink-0 rounded-xl object-cover" />;

    return (
        <>
            <HeroSdgs aktif={aktif} lalu={lalu} daftarTahun={sdgs.map((s) => s.tahun)} setTahun={setTahun} />

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                <Sorotan label="Skor Tertinggi" ikon={ikonTujuan(urut[0].no)}>
                    <p className="truncate text-sm font-bold text-slate-800" title={urut[0].nama}>{urut[0].nama}</p>
                    <p className="text-lg font-black text-primary tabular-nums">{formatAngka(urut[0].skor)}</p>
                </Sorotan>
                <Sorotan label="Skor Terendah" ikon={ikonTujuan(urut.at(-1).no)}>
                    <p className="truncate text-sm font-bold text-slate-800" title={urut.at(-1).nama}>{urut.at(-1).nama}</p>
                    <p className="text-lg font-black text-primary tabular-nums">{formatAngka(urut.at(-1).skor)}</p>
                </Sorotan>
                <Sorotan
                    label="Skor di Atas 50"
                    ikon={<span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-2xl text-primary"><i className="bx bx-target-lock" aria-hidden="true" /></span>}
                >
                    <p className="text-lg font-black text-slate-800">
                        {aktif.tujuan.filter((t) => t.skor >= 50).length} <span className="text-sm font-semibold text-slate-500">dari 18 tujuan</span>
                    </p>
                </Sorotan>
            </div>

            {sdgs.length > 1 && <TrenSdgs sdgs={sdgs} tahun={aktif.tahun} />}

            <section className="mt-10">
                <div className="text-center">
                    <h2 className="text-xl font-bold text-primary sm:text-2xl lg:text-3xl">Skor per Tujuan {aktif.tahun}</h2>
                    <p className="mt-1 text-sm font-medium text-slate-500 sm:text-base">
                        Capaian desa pada 18 tujuan SDGs Desa{lalu ? `, beserta perubahan dibanding tahun ${lalu.tahun}` : ''}
                    </p>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {aktif.tujuan.map((t) => (
                        <KartuTujuan key={`${aktif.tahun}-${t.no}`} {...t} selisih={lalu ? t.skor - (skorLalu.get(t.no) ?? 0) : null} />
                    ))}
                </div>
            </section>
        </>
    );
};

// skor diisi admin (SdgsDesa::rekapPublik), dimuat susulan dengan skeleton
const Sdgs = ({ sdgs }) => (
    <>
        <Head title="Infografis SDGs Desa" />
        <div className="mx-auto mb-12 w-full md:w-[95%]">
            <Deferred data="sdgs" fallback={<SkeletonSdgs />}>
                <IsiSdgs sdgs={sdgs} />
            </Deferred>
        </div>
    </>
);
Sdgs.layout = [MainLayout, SecondLayout];
export default Sdgs;
