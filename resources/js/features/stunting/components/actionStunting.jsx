import { Trash2, Pencil } from 'lucide-react';
import IsDeleteConfirm from '../../../components/isDeleteConfirms';
import { useState } from 'react';
import TemplateForm from '../../../components/templateForm';
import AddDataPosyandu from './addDataPosyandu';
const ActionStunting = ({nama_lengkap, id, value}) => {
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [showUpdate, setShowUpdate] = useState(false);
    return (
        <div className="flex items-center justify-center gap-1">
            <button
                onClick={() => setShowUpdate(true)}
                title="Sunting Data"
                className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition border border-transparent hover:border-amber-200"
            >
                <Pencil className="w-4 h-4" />
            </button>
            <button
                onClick={() => setConfirmDelete(true)}
                title="Hapus Data"
                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition border border-transparent hover:border-rose-200"
            >
                <Trash2 className="w-4 h-4" />
            </button>
            {confirmDelete && <IsDeleteConfirm  itemId={id} setIsOpenConfirm={setConfirmDelete} dataComponent={['stunting']} title='Hapus Data Posyandu?' url={'admin.hapus.data.posyandu'} itemName={nama_lengkap}  />}
            {showUpdate && <TemplateForm Components={AddDataPosyandu} setIsOpenForm={setShowUpdate} title={'Update Data Posyandu'} body={`Silahkan Masukkan Data Update Untuk Balita Bernama ${nama_lengkap}`} value={value} />}
        </div>
    )
}
export default ActionStunting