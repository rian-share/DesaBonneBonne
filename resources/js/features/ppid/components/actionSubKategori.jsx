import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import IsDeleteConfirm from "../../../components/isDeleteConfirms";
import { AnimatePresence } from "framer-motion";
import TemplateForm from "../../../components/templateForm";
import addSubKategori from "./addSubKategori";
const ActionSubKategori = ({ item }) => {
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);
    const [showUpdate, setShowUpdate] = useState(false);
    return (
        <div className="flex shadow-xs bg-primary/5 shadow-primary/50 p-1 rounded-xl items-center gap-1" onClick={(e) => e.stopPropagation()}>
            <button
                onClick={() => setShowUpdate(true)}
                title="Edit Sub Kategori"
                className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition border border-transparent hover:border-amber-200 cursor-pointer"
            >
                <Pencil className="w-4 h-4" />
            </button>
            <button
                onClick={() => setShowConfirmDelete(true)}
                title="Hapus Sub Kategori"
                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition border border-transparent hover:border-rose-200 cursor-pointer"
            >
                <Trash2 className="w-4 h-4" />
            </button>
            <AnimatePresence>
                {showConfirmDelete && <IsDeleteConfirm
                    key={'delete_confirm'}
                    dataComponent={['ppid_subKegori']}
                    itemId={item.id}
                    itemName={item.nama_sub_kategori}
                    setIsOpenConfirm={setShowConfirmDelete}
                    title={`Anda Yakin Ingin Menghapus SubKategori ini "${item.nama_sub_kategori}"`}
                    url={'admin.hapus.ppid.sub_kategori'}
                />}

                {showUpdate && <TemplateForm
                    key={'update_subkategori'}
                    Components={addSubKategori}
                    setIsOpenForm={setShowUpdate}
                    title={'Edit Sub Kategori PPID'}
                    body={'Perbarui nama atau pengelompokan sub kategori dokumen informasi publik desa.'}
                    value={item}
                />

                }
            </AnimatePresence>
        </div>)
}

export default ActionSubKategori;