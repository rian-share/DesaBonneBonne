import { Edit3, Trash2 } from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import IsDeleteConfirm from "../../../components/isDeleteConfirms";
import TambahPenduduk from "../layouts/tambahPenduduk";
const ActionKependudukan = ({value}) => {
    const [isOpenConfirm, setIsOpenConfirm] = useState(false);
    const [showUpdate, setShowUpdate] = useState(false);
    return (
        <div className="flex justify-center items-center gap-2">
            <button onClick={_ => setShowUpdate(true)}
             className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition border border-transparent hover:border-amber-200">
                <Edit3 className="w-4 h-4" />
            </button>
            <button onClick={_ => setIsOpenConfirm(true)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition border border-transparent hover:border-rose-200">
                <Trash2 className="w-4 h-4" />
            </button>
            <AnimatePresence>
                {showUpdate && <TambahPenduduk modalMode={'tambah'} setIsModalOpen={setShowUpdate} value={value}/>}
                {isOpenConfirm && <IsDeleteConfirm dataComponent={['kependudukan', 'allKependudukan']} key={'isConfirms'} url={'admin.hapus.kependudukan'} setIsOpenConfirm={setIsOpenConfirm} itemName={value.nama_lengkap} itemId={value.id} />}
            </AnimatePresence>
        </div>
    )
}
export default ActionKependudukan;