import { Deferred, Head } from '@inertiajs/react';
import MainLayout from '../../../Layouts/mainLayout';
import SecondLayout from '../../../Layouts/secondLayout';
import InfografisPenduduk from './partials/infografisPenduduk';
import JumlahPenduduk from './partials/jumlahPenduduk';
import KelompokUmur from './partials/kelompokUmur';
import Dusun from './partials/dusun';
import WajibPilih from './partials/wajibPilih';
import BerPekerjaan from './partials/BerdasarkanPekerjaan';
import SkeletonPenduduk from './partials/skeletonPenduduk';
import { Bagian, DaftarBatang } from '../../../features/infografis/kartu';

const Statistik = ({ statistik }) => {
    const total = statistik.ringkasan.total;
    return (
        <>
            <JumlahPenduduk ringkasan={statistik.ringkasan} />
            <KelompokUmur umur={statistik.umur} />
            <div className="grid gap-x-6 lg:grid-cols-2">
                <Dusun dusun={statistik.dusun} total={total} />
                <WajibPilih wajibPilih={statistik.wajib_pilih} total={total} />
            </div>
            <BerPekerjaan pekerjaan={statistik.pekerjaan} total={total} />
            <div className="grid gap-x-6 lg:grid-cols-2">
                <Bagian judul="Berdasarkan Perkawinan" sub="Status pernikahan penduduk">
                    <DaftarBatang data={statistik.perkawinan} total={total} />
                </Bagian>
                <Bagian judul="Berdasarkan Agama" sub="Agama yang dianut penduduk">
                    <DaftarBatang data={statistik.agama} total={total} />
                </Bagian>
            </div>
        </>
    );
};

// statistik dihitung di server (Infografis::statistikPenduduk) & dimuat susulan dengan skeleton
const Penduduk = ({ statistik }) => (
    <>
        <Head title="Infografis Penduduk" />
        <div className="mx-auto mb-12 w-full md:w-[95%]">
            <InfografisPenduduk />
            <Deferred data="statistik" fallback={<SkeletonPenduduk />}>
                <Statistik statistik={statistik} />
            </Deferred>
        </div>
    </>
);
Penduduk.layout = [MainLayout, SecondLayout];
export default Penduduk;
