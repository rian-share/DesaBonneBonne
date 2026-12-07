import Header from './partials/header';
import Option from './partials/option';
import Sambutan from './partials/sambutan';
import Peta from './partials/peta';
import Organisasi from './partials/organisasi';
import AdministrasiPenduduk from './partials/administrasiPenduduk';
import { Deferred, Head } from "@inertiajs/react";
import ApbDesa from './partials/apbDesa';
import BeritaDesa from './partials/beritaDesa';
import GaleriDesa from './partials/galeriDesa';
import PotensiDesa from './partials/potensiDesa';
import MainLayout from '../../Layouts/mainLayout';
import {
    SkeletonAdministrasi,
    SkeletonApbDesa,
    SkeletonBerita,
    SkeletonGaleri,
    SkeletonOrganisasi,
    SkeletonPotensi,
    SkeletonSambutan,
} from './partials/skeletonHome';

// props selain img dimuat susulan (Inertia::defer grup 'beranda' di Index::index)
const Home = ({ img, profil_kepdes, aparatur, artikel, galeri, statistik_penduduk, apbs, potensi }) => {
    return (
        <>
            <Head title="Home" />
            <Header img={img} />
            <div className='mx-auto max-w-7xl px-4 text-black sm:px-6 lg:px-8'>
                <Option />
                <Deferred data="profil_kepdes" fallback={<SkeletonSambutan />}>
                    <Sambutan profil={profil_kepdes} />
                </Deferred>
                <Peta />
                <Deferred data="aparatur" fallback={<SkeletonOrganisasi />}>
                    <Organisasi aparatur={aparatur} />
                </Deferred>
                <Deferred data="statistik_penduduk" fallback={<SkeletonAdministrasi />}>
                    <AdministrasiPenduduk statistik={statistik_penduduk} />
                </Deferred>
                <Deferred data="apbs" fallback={<SkeletonApbDesa />}>
                    <ApbDesa apbs={apbs} />
                </Deferred>
                <Deferred data="artikel" fallback={<SkeletonBerita />}>
                    <BeritaDesa artikel={artikel} />
                </Deferred>
                <Deferred data="galeri" fallback={<SkeletonGaleri />}>
                    <GaleriDesa galeri={galeri} />
                </Deferred>
                <Deferred data="potensi" fallback={<SkeletonPotensi />}>
                    <PotensiDesa potensi={potensi} />
                </Deferred>
            </div>
        </>
    );

};
Home.layout = (page) => <MainLayout children={page} />;
export default Home;
