import { Deferred, Head } from '@inertiajs/react';
import { useState } from 'react';
import MainLayout from '../../../Layouts/mainLayout';
import SecondLayout from '../../../Layouts/secondLayout';
import DanaDesa from './partials/danaDesa';
import PendapatanTahunKeTahun from './partials/pendapatanTahunKeTahun';
import PendapatanDesaTahunIni from './partials/pendapatanDesaTahunIni';
import BelanjaDesa from './partials/belanjaDesa';
import KeuanganDesa from './partials/keuanganDesa';
import SkeletonApbs from './partials/skeletonApbs';

const IsiApbs = ({ apbdes }) => {
    const tahunIni = new Date().getFullYear();
    // tahun berjalan bila ada datanya, selain itu tahun terakhir (sama dengan ringkasan di beranda)
    const [tahun, setTahun] = useState(() => (apbdes.find((a) => a.ringkasan.tahun === tahunIni) ?? apbdes.at(-1))?.ringkasan.tahun);

    if (apbdes.length === 0) {
        return (
            <div className="mx-auto mt-10 rounded-2xl border border-gray-100 bg-white px-6 py-16 text-center shadow-md lg:w-[95%] xl:w-[90%] 2xl:w-[80%]">
                <i className="bx bx-wallet text-5xl text-primary/40" aria-hidden="true" />
                <p className="mt-2 font-bold text-gray-700">Belum ada data APB Desa yang dipublikasikan</p>
            </div>
        );
    }

    const { ringkasan, rincian } = apbdes.find((a) => a.ringkasan.tahun === tahun);
    const per = (jenis) => rincian.filter((k) => k.jenis === jenis);

    return (
        <>
            <DanaDesa ringkasan={ringkasan} daftarTahun={apbdes.map((a) => a.ringkasan.tahun)} tahun={tahun} setTahun={setTahun} />
            <PendapatanTahunKeTahun apbdes={apbdes} />
            {/* key = tahun agar akordeon kembali tertutup saat tahun diganti */}
            <div key={tahun}>
                <PendapatanDesaTahunIni tahun={tahun} kelompok={per('Pendapatan')} total={ringkasan.pendapatan} />
                <BelanjaDesa tahun={tahun} kelompok={per('Belanja')} total={ringkasan.belanja} />
                <KeuanganDesa tahun={tahun} ringkasan={ringkasan} kelompok={[...per('Penerimaan'), ...per('Pengeluaran')]} />
            </div>
        </>
    );
};

// rekap semua tahun dihitung di server (Apbs_Kelompok::rekapPublik) & dimuat susulan dengan skeleton
const Apbs = ({ apbdes }) => (
    <>
        <Head title="Infografis APB Desa" />
        <div className="mx-auto mb-12 w-[95%]">
            <Deferred data="apbdes" fallback={<SkeletonApbs />}>
                <IsiApbs apbdes={apbdes} />
            </Deferred>
        </div>
    </>
);
Apbs.layout = [MainLayout, SecondLayout];
export default Apbs;
