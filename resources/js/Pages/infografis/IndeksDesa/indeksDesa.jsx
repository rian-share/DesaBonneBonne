import { Deferred, Head } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import MainLayout from '../../../Layouts/mainLayout';
import SecondLayout from '../../../Layouts/secondLayout';
import { formatAngka, gayaStatus } from '../../../features/indeks_desa/utils/indeksDesa';
import HeroIndeks from './partials/heroIndeks';
import TanggaStatus from './partials/tanggaStatus';
import KartuDimensi from './partials/kartuDimensi';
import { KomposisiIndeks, RadarDimensi, TrenIndeks } from './partials/grafikIndeks';
import RincianDimensi from './partials/rincianDimensi';
import SkeletonIndeks from './partials/skeletonIndeks';
import { angka1, Selisih, siapkanRekap } from './partials/umum';

const Sorotan = ({ label, children }) => (
    <div className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-black/5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
        <div className="mt-1.5">{children}</div>
    </div>
);

const IsiIndeks = ({ indeksDesa, dimensi, status }) => {
    const [tahun, setTahun] = useState(indeksDesa.at(-1)?.tahun);
    const posisi = indeksDesa.findIndex((v) => v.tahun === tahun);
    const aktif = indeksDesa[posisi];
    const lalu = posisi > 0 ? indeksDesa[posisi - 1] : null;

    const rekap = useMemo(() => siapkanRekap(aktif, dimensi), [aktif, dimensi]);
    const rekapLalu = useMemo(() => siapkanRekap(lalu, dimensi), [lalu, dimensi]);

    if (!aktif) {
        return (
            <>
                <HeroIndeks daftarTahun={[]} />
                <div className="mt-6 rounded-3xl bg-white px-6 py-16 text-center shadow-lg ring-1 ring-black/5">
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-4xl text-primary">
                        <i className="bx bx-line-chart" aria-hidden="true" />
                    </span>
                    <p className="mt-4 text-lg font-bold text-slate-800">Data Indeks Desa belum tersedia</p>
                    <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">Nilai Indeks Desa akan tampil di sini setelah diperbarui oleh pemerintah desa.</p>
                </div>
            </>
        );
    }

    const statusAktif = status.find((s) => s.id === aktif.status_id);
    const statusLalu = lalu && status.find((s) => s.id === lalu.status_id);
    const totalSkor = rekap.reduce((a, d) => a + d.skor, 0);
    const totalMaks = rekap.reduce((a, d) => a + d.skor_maks, 0);
    const urut = [...rekap].sort((a, b) => b.persen - a.persen);

    return (
        <>
            <HeroIndeks aktif={aktif} status={statusAktif} daftarTahun={indeksDesa.map((v) => v.tahun)} setTahun={setTahun} />
            <TanggaStatus nilai={aktif.nilai_indeks} status={statusAktif} daftarStatus={status} />

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
                <Sorotan label="Total Skor">
                    <p className="text-2xl font-black text-slate-900 tabular-nums">{totalSkor} <span className="text-sm font-semibold text-slate-400">/ {totalMaks} poin</span></p>
                </Sorotan>
                <Sorotan label="Perubahan Nilai">
                    {lalu ? (
                        <div className="flex flex-wrap items-center gap-2">
                            <Selisih nilai={aktif.nilai_indeks - lalu.nilai_indeks} className="!text-sm" />
                            <span className="text-xs text-slate-500">dari {lalu.tahun} ({formatAngka(lalu.nilai_indeks)})</span>
                        </div>
                    ) : <p className="text-sm text-slate-500">Belum ada data tahun sebelumnya</p>}
                </Sorotan>
                <Sorotan label="Perubahan Status">
                    {statusLalu ? (
                        statusLalu.id === statusAktif?.id
                            ? <p className="text-sm font-bold text-slate-700">Tetap <span className={`ml-1 rounded-full px-2 py-0.5 text-xs ring-1 ${gayaStatus(statusAktif?.peringkat)}`}>{statusAktif?.nama}</span></p>
                            : <p className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                                <span className={`rounded-full px-2 py-0.5 ring-1 ${gayaStatus(statusLalu.peringkat)}`}>{statusLalu.nama}</span>
                                <i className="bx bx-right-arrow-alt text-base text-slate-400" aria-label="menjadi" />
                                <span className={`rounded-full px-2 py-0.5 ring-1 ${gayaStatus(statusAktif?.peringkat)}`}>{statusAktif?.nama}</span>
                            </p>
                    ) : <p className="text-sm text-slate-500">Belum ada data tahun sebelumnya</p>}
                </Sorotan>
                <Sorotan label="Dimensi Terkuat / Terlemah">
                    <p className="truncate text-sm font-bold text-slate-800" title={urut[0].nama}><i className="bx bx-up-arrow-alt text-emerald-600" aria-hidden="true" /> {urut[0].nama} · {angka1(urut[0].persen)}%</p>
                    <p className="truncate text-sm font-bold text-slate-800" title={urut.at(-1).nama}><i className="bx bx-down-arrow-alt text-rose-600" aria-hidden="true" /> {urut.at(-1).nama} · {angka1(urut.at(-1).persen)}%</p>
                </Sorotan>
            </div>

            <section className="mt-10">
                <div className="text-center">
                    <h2 className="text-xl font-bold text-primary sm:text-2xl lg:text-3xl">Ringkasan 6 Dimensi Indeks Desa {aktif.tahun}</h2>
                    <p className="mt-1 text-sm font-medium text-slate-500 sm:text-base">Capaian Desa Bonne-Bonne pada setiap pilar pembangunan desa</p>
                </div>
                <KartuDimensi rekap={rekap} rekapLalu={rekapLalu} totalMaks={totalMaks} tahunLalu={lalu?.tahun} />
            </section>

            <section className="mt-10">
                <div className="text-center">
                    <h2 className="text-xl font-bold text-primary sm:text-2xl lg:text-3xl">Capaian Dimensi & Perkembangan Indeks</h2>
                    <p className="mt-1 text-sm font-medium text-slate-500 sm:text-base">Perbandingan capaian dimensi dan tren nilai Indeks Desa</p>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <RadarDimensi rekap={rekap} rekapLalu={rekapLalu} tahun={aktif.tahun} tahunLalu={lalu?.tahun} />
                    <TrenIndeks indeksDesa={indeksDesa} daftarStatus={status} tahun={aktif.tahun} />
                </div>
                <KomposisiIndeks rekap={rekap} totalMaks={totalMaks} nilai={aktif.nilai_indeks} tahun={aktif.tahun} />
            </section>

            <RincianDimensi rekap={rekap} rekapLalu={rekapLalu} aktif={aktif} status={statusAktif} totalSkor={totalSkor} totalMaks={totalMaks} tahunLalu={lalu?.tahun} />
        </>
    );
};

// data & rumus sama dengan admin Indeks Desa (IndeksDesa::denganSkor + rekapDimensi), dimuat susulan dengan skeleton
const IndeksDesa = ({ indeksDesa, dimensi, status }) => (
    <>
        <Head title="Infografis Indeks Desa" />
        <div className="mx-auto mb-12 w-full md:w-[95%]">
            <Deferred data={['indeksDesa', 'dimensi', 'status']} fallback={<SkeletonIndeks />}>
                <IsiIndeks indeksDesa={indeksDesa} dimensi={dimensi} status={status} />
            </Deferred>
        </div>
    </>
);
IndeksDesa.layout = [MainLayout, SecondLayout];
export default IndeksDesa;
