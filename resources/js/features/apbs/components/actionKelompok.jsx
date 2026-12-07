import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import IsDeleteConfirm from "../../../components/isDeleteConfirms";
import { AnimatePresence } from "framer-motion";
import TemplateForm from "../../../components/templateForm";
import AddKelompok from "./addKelompok";
const ActionKelompok = ({ kelompok }) => {
    const [isDelete, setIsDelete] = useState(false);
    const [isUpdate, setIsUpdate] = useState(false);
    return (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
            <button
                onClick={() => setIsUpdate(true)}
                title="Edit Kelompok"
                className="p-2 text-stone-400 hover:text-stone-800 hover:bg-stone-100 rounded-xl transition"
            >
                <Pencil className="w-4 h-4" />
            </button>
            <button
                onClick={() => setIsDelete(true)}
                title="Hapus Kelompok"
                className="p-2 text-stone-400 hover:text-rose-900 hover:bg-rose-950/10 rounded-xl transition"
            >
                <Trash2 className="w-4 h-4" />
            </button>
            <AnimatePresence>
                {isDelete && (
                    <IsDeleteConfirm
                        key={'deleteKelompok'}
                        title={`Anda Yakin Ingin Menghapus Kelompok ini`}
                        setIsOpenConfirm={setIsDelete}
                        dataComponent={['apbsKelompok']}
                        itemName={kelompok.nama_kelompok}
                        itemId={kelompok.id}
                        url={'admin.hapus.apbd.kelompok'}
                    />
                )}

                {isUpdate && (
                    <TemplateForm
                        key={'updateKelompok'}
                        Components={AddKelompok}
                        setIsOpenForm={setIsUpdate}
                        value={kelompok}
                        title={'Edit Kelompok Anggaran'}
                        body={'Pastikan struktur kelompok anggaran sudah benar.'}
                    />
                )}
            </AnimatePresence>
        </div>
    )
}
export default ActionKelompok;