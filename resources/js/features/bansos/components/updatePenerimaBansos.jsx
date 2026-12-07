import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react';
import FormBansos from '../layouts/formBansos';
import IsDeleteConfirm from '../../../components/isDeleteConfirms';
import { AnimatePresence } from 'framer-motion';
const UpdatePenerimaBansos = ({ penerima_bansos }) => {
    const [showModalUpdate, setShowModalUpdate] = useState({});
    const [showConfirm, setShowConfirm] = useState(false);
    return (
        <div className='flex gap-2'>
            <button onClick={_ => setShowModalUpdate({
                tabActive: 'updateUsulan',
                title: 'Edit Penerima Program Bansos',
                subTitle: 'Silahkan Masukkan Perubahan Pada Penduduk yang Menerima Bansos '
            })} title="Edit Penerima" className="p-1.5 bg-green-100 text-green-600 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors cursor-pointer">
                <Pencil className="w-3.5 h-3.5" />
            </button>
            <button onClick={_ => setShowConfirm(true)} title="Batalkan Penerima" className="p-1.5 bg-rose-100 text-rose-600 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition-colors cursor-pointer">
                <Trash2 className="w-3.5 h-3.5" />
            </button>
            {showModalUpdate?.title && <FormBansos setIsFormOpen={setShowModalUpdate} title={showModalUpdate.title} subTitle={showModalUpdate.subTitle} tabActive={showModalUpdate.tabActive} penerima_bansos={penerima_bansos} />}
            <AnimatePresence>
                {showConfirm && <IsDeleteConfirm key={'delete_penduduk_bansos'} url={'admin.hapus.penerima.bansos'} title='Hapus Data Penduduk Penerima Bansos' setIsOpenConfirm={setShowConfirm}  itemId={penerima_bansos.id} itemName={penerima_bansos?.penduduk?.nama_lengkap} />}
            </AnimatePresence>
        </div>
    )
}
export default UpdatePenerimaBansos;