import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import TemplateForm from "../../../components/templateForm";
import AddRincian from "./addRincian";
import { AnimatePresence } from "framer-motion";
import IsDeleteConfirm from "../../../components/isDeleteConfirms";
const ActionUraian = ({ item }) => {
    const [isDelete, setIsDelete] = useState(false);
    const [isUpdate, setIsUpdate] = useState(false);
    return (
        <div className="flex items-center justify-end gap-1">
            <button
                onClick={_ => setIsUpdate(true)}
                title="Edit Item"
                className="p-1.5 text-stone-400 hover:text-stone-800 hover:bg-stone-100 rounded-lg transition"
            >
                <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
                onClick={_ => setIsDelete(true)}
                title="Hapus Item"
                className="p-1.5 text-stone-400 hover:text-rose-900 hover:bg-rose-950/10 rounded-lg transition"
            >
                <Trash2 className="w-3.5 h-3.5" />
            </button>
            <AnimatePresence>
                {
                    isDelete && <IsDeleteConfirm
                        key={item.uraian}
                        dataComponent={['apbsKelompok']}
                        title="Apakah Anda Yakin Igin Menghapus Uraian Ini"
                        itemName={item.uraian}
                        setIsOpenConfirm={setIsDelete}
                        itemId={item.id}
                        url={'admin.hapus.apbd.uraian'}
                    />
                }

                {
                    isUpdate && <TemplateForm
                        key={item.uraian}
                        Components={AddRincian}
                        setIsOpenForm={setIsUpdate}
                        value={item}
                        title={'Edit Rincian Anggaran'}
                        body={'Pastikan Pembaruan Rincian Anda Sudah Benar!'}
                    />
                }
            </AnimatePresence>
        </div>
    )
}
export default ActionUraian;