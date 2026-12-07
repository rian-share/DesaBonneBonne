import { useState } from 'react';
import { Deferred, Head } from '@inertiajs/react';
import { AnimatePresence } from 'framer-motion';
import { Target } from 'lucide-react';
import AdminLayout from '../../../Layouts/adminLayout';
import TemplateForm from '../../../components/templateForm';
import IsDeleteConfirm from '../../../components/isDeleteConfirms';
import HeaderIndeks from '../../../features/indeks_desa/components/headerIndeks';
import KosongIndeks from '../../../features/indeks_desa/components/kosongIndeks';
import RingkasanSdgs from '../../../features/sdgs_desa/components/ringkasanSdgs';
import DaftarTujuan from '../../../features/sdgs_desa/components/daftarTujuan';
import FormSdgsDesa from '../../../features/sdgs_desa/components/formSdgsDesa';
import SkeletonSdgsDesa from '../../../features/sdgs_desa/components/skeletonSdgsDesa';

// sdgsDesa = [{ id, tahun, skor_total, skor: { 1..18: skor }, tanggal_pemutakhiran }], tujuan = { 1..18: nama }
const SdgsDesa = ({ sdgsDesa = [], tujuan = {} }) => {
    const [tahunDipilih, setTahunDipilih] = useState(null);
    const [modal, setModal] = useState(false); // 'tambah' | 'edit' | 'hapus' | false

    const cari = sdgsDesa.findIndex((v) => v.tahun === tahunDipilih);
    const posisi = cari === -1 ? sdgsDesa.length - 1 : cari;
    const aktif = sdgsDesa[posisi];
    const lalu = posisi > 0 ? sdgsDesa[posisi - 1] : null;

    return (
        <Deferred data="sdgsDesa" fallback={<SkeletonSdgsDesa />}>
            <Head title="SDGs Desa Bonne-Bonne" />
            <div className="space-y-6">
                <HeaderIndeks
                    Ikon={Target}
                    judul="SDGs Desa"
                    deskripsi="Skor 18 tujuan pembangunan berkelanjutan desa, disalin dari dashboard SDGs Desa Kemendesa"
                    daftarTahun={sdgsDesa.map((v) => v.tahun)}
                    tahunAktif={aktif?.tahun}
                    setTahun={setTahunDipilih}
                    onTambah={() => setModal('tambah')}
                    onEdit={() => setModal('edit')}
                    onHapus={() => setModal('hapus')}
                    bisaTambah
                />

                {!aktif ? (
                    <KosongIndeks
                        Ikon={Target}
                        judul="Belum Ada Data SDGs Desa"
                        deskripsi="Masukkan skor SDGs Desa dari dashboard resmi Kemendesa untuk ditampilkan di halaman infografis SDGs."
                        onTambah={() => setModal('tambah')}
                    />
                ) : (
                    <>
                        <RingkasanSdgs aktif={aktif} lalu={lalu} tujuan={tujuan} />
                        <DaftarTujuan aktif={aktif} lalu={lalu} tujuan={tujuan} />
                    </>
                )}
            </div>

            <AnimatePresence>
                {modal === 'tambah' && (
                    <TemplateForm
                        key="tambahSdgs"
                        Components={FormSdgsDesa}
                        setIsOpenForm={setModal}
                        title="Input Data SDGs Desa"
                        body="Salin skor total dan skor tiap tujuan dari dashboard SDGs Desa Kemendesa."
                    />
                )}
                {modal === 'edit' && aktif && (
                    <TemplateForm
                        key="editSdgs"
                        Components={FormSdgsDesa}
                        setIsOpenForm={setModal}
                        value={aktif}
                        title={`Edit SDGs Desa Tahun ${aktif.tahun}`}
                        body="Perbarui skor bila ada pemutakhiran dari dashboard resmi."
                    />
                )}
                {modal === 'hapus' && aktif && (
                    <IsDeleteConfirm
                        key="hapusSdgs"
                        setIsOpenConfirm={setModal}
                        title="Hapus Data SDGs Desa?"
                        description="Skor total beserta skor 18 tujuan tahun ini akan dihapus permanen."
                        itemName={`SDGs Desa Tahun ${aktif.tahun}`}
                        itemId={aktif.id}
                        url="admin.sdgs.desa.delete"
                        dataComponent={['sdgsDesa']}
                    />
                )}
            </AnimatePresence>
        </Deferred>
    );
};

SdgsDesa.layout = (page) => <AdminLayout children={page} />;
export default SdgsDesa;
