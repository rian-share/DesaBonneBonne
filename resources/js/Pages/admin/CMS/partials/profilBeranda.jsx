
import ImgHome from "../../../../features/profilDesa/components/imgHome";
import ProfilKepdes from "../../../../features/profilDesa/components/profilKepdes";
import VisiMisi from "../../../../features/profilDesa/components/visiMisi";
import BaganDesa from "../../../../features/profilDesa/components/baganDesa";
import JamPelayanan from "../../../../features/profilDesa/components/jamPelayanan";
import KontakDesa from "../../../../features/profilDesa/components/kontakDesa";
import WilayahDesa from "../../../../features/profilDesa/components/wilayahDesa";
import SkeletonProfilBeranda from "../../../../features/profilDesa/components/skeletonProfilBeranda";
import { Deferred, usePage } from "@inertiajs/react";

// semua prop defer grup 'img' di DashboardAdmin::cms()
const PROFIL_PROPS = ['img', 'profil_kepdes', 'visi_misi', 'bagan_desa', 'jam_pelayanan', 'kontak_desa', 'wilayah_desa'];

const ProfilBeranda = () => {
  const {visi_misi} = usePage().props;
  return (
    <Deferred data={PROFIL_PROPS} fallback={<SkeletonProfilBeranda />}>
      {/* bento: hero, wilayah & bagan selebar penuh, profil kades tinggi di kiri, visi-misi + jam + kontak di kanan */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <ImgHome />
        <ProfilKepdes />
        <VisiMisi {...visi_misi}/>
        <JamPelayanan />
        <KontakDesa />
        <WilayahDesa />
        <BaganDesa />
      </div>
    </Deferred>
  );
}
export default ProfilBeranda;
