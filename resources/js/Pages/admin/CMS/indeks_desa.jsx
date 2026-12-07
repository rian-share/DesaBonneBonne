import { useMemo, useState } from 'react';
import { Deferred, Head } from '@inertiajs/react';
import { AnimatePresence } from 'framer-motion';
import AdminLayout from '../../../Layouts/adminLayout';
import TemplateForm from '../../../components/templateForm';
import IsDeleteConfirm from '../../../components/isDeleteConfirms';
import HeaderIndeks from '../../../features/indeks_desa/components/headerIndeks';
import RingkasanIndeks from '../../../features/indeks_desa/components/ringkasanIndeks';
import TrenIndeksChart from '../../../features/indeks_desa/components/trenIndeksChart';
import DimensiRadarChart from '../../../features/indeks_desa/components/dimensiRadarChart';
import SubDimensiBarChart from '../../../features/indeks_desa/components/subDimensiBarChart';
import TabelSkor from '../../../features/indeks_desa/components/tabelSkor';
import FormIndeksDesa from '../../../features/indeks_desa/components/formIndeksDesa';
import KosongIndeks from '../../../features/indeks_desa/components/kosongIndeks';
import SkeletonIndeksDesa from '../../../features/indeks_desa/components/skeletonIndeksDesa';
import { rekapDimensi } from '../../../features/indeks_desa/utils/indeksDesa';

const IndeksDesa = ({ indeksDesa = [], dimensi = [], status = [] }) => {
    const [tahunDipilih, setTahunDipilih] = useState(null);
    const [modal, setModal] = useState(false); // 'tambah' | 'edit' | 'hapus' | false

    const cari = indeksDesa.findIndex(v => v.tahun === tahunDipilih);
    const posisi = cari === -1 ? indeksDesa.length - 1 : cari;
    const aktif = indeksDesa[posisi];
    const lalu = posisi > 0 ? indeksDesa[posisi - 1] : null;

    const rekapAktif = useMemo(() => rekapDimensi(aktif, dimensi), [aktif, dimensi]);
    const rekapLalu = useMemo(() => (lalu ? rekapDimensi(lalu, dimensi) : null), [lalu, dimensi]);
    const statusAktif = status.find(s => s.id === aktif?.status_id);

    return (
        <Deferred data={['indeksDesa', 'dimensi', 'status']} fallback={<SkeletonIndeksDesa />}>
            <Head title="Indeks Desa Bonne-Bonne" />
            <div className="space-y-6">
                <HeaderIndeks
                    daftarTahun={indeksDesa.map(v => v.tahun)}
                    tahunAktif={aktif?.tahun}
                    setTahun={setTahunDipilih}
                    onTambah={() => setModal('tambah')}
                    onEdit={() => setModal('edit')}
                    onHapus={() => setModal('hapus')}
                    bisaTambah={dimensi.length > 0}
                />

                {!aktif ? (
                    <KosongIndeks onTambah={() => setModal('tambah')} masterKosong={dimensi.length === 0} />
                ) : (
                    <>
                        <RingkasanIndeks aktif={aktif} lalu={lalu} status={statusAktif} daftarStatus={status} />

                        <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
                            <div className="xl:col-span-3">
                                <TrenIndeksChart indeksDesa={indeksDesa} daftarStatus={status} />
                            </div>
                            <div className="xl:col-span-2">
                                <DimensiRadarChart
                                    rekapAktif={rekapAktif}
                                    rekapLalu={rekapLalu}
                                    tahunAktif={aktif.tahun}
                                    tahunLalu={lalu?.tahun}
                                />
                            </div>
                        </div>

                        <SubDimensiBarChart rekap={rekapAktif} tahun={aktif.tahun} />
                        <TabelSkor rekap={rekapAktif} tahun={aktif.tahun} />
                    </>
                )}
            </div>

            <AnimatePresence>
                {modal === 'tambah' && (
                    <TemplateForm
                        key="tambahIndeks"
                        Components={FormIndeksDesa}
                        setIsOpenForm={setModal}
                        title="Input Data Indeks Desa"
                        body="Isi skor tiap sub-dimensi sesuai laporan resmi. Nilai dan status dihitung otomatis."
                    />
                )}
                {modal === 'edit' && aktif && (
                    <TemplateForm
                        key="editIndeks"
                        Components={FormIndeksDesa}
                        setIsOpenForm={setModal}
                        value={aktif}
                        title={`Edit Indeks Desa Tahun ${aktif.tahun}`}
                        body="Perbarui skor bila ada koreksi dari laporan resmi. Nilai dan status ikut dihitung ulang."
                    />
                )}
                {modal === 'hapus' && aktif && (
                    <IsDeleteConfirm
                        key="hapusIndeks"
                        setIsOpenConfirm={setModal}
                        title="Hapus Data Indeks Desa?"
                        description="Nilai indeks beserta seluruh skor sub-dimensi tahun ini akan dihapus permanen."
                        itemName={`Indeks Desa Tahun ${aktif.tahun}`}
                        itemId={aktif.id}
                        url="admin.indeks.desa.delete"
                        dataComponent={['indeksDesa']}
                    />
                )}
            </AnimatePresence>
        </Deferred>
    );
};

IndeksDesa.layout = (page) => <AdminLayout children={page} />;
export default IndeksDesa;
