import { Pencil, Trash2 } from "lucide-react";
import IsDeleteConfirm from "../../../components/isDeleteConfirms";
import { AnimatePresence } from "framer-motion";
import TemplateForm from "../../../components/templateForm";
import AddKategori from "./addKategori";
import { useState } from "react";
const ActionManagement = ({ isDelete, setIsDelete, kategori }) => {
    const [showUpdate, setShowUpdate] = useState(false);
    return (
        <div className="flex items-center gap-1 shrink-0">
            <button
                type="button"
                onClick={_ => setShowUpdate(true)}
                title="Edit Kategori"
                className="p-2 text-amber-600 hover:bg-amber-50 rounded-xl transition border border-transparent hover:border-amber-200"
            >
                <Pencil className="w-4 h-4" />
            </button>
            <button
                type="button"
                onClick={_ => setIsDelete(true)}
                title="Hapus Kategori"
                className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl border border-transparent hover:border-rose-100 transition-all"
            >
                <Trash2 className="w-4 h-4" />
            </button>
            <AnimatePresence>
                {isDelete && <IsDeleteConfirm 
                key={kategori.nama_listing}
                dataComponent={['listings','kategori']}
                itemName={kategori.nama_listing}
                setIsOpenConfirm={setIsDelete}
                title="Anda Yakin Ingin Menghapus Kategori Ini?"
                url={'admin.hapus.data.kategori'}
                description="Menghapus Kategori Akan Ikut Menghapus Listing Yang Terkait Dengan Ketegori Ini"
                itemId={kategori.id}
                />}
                {showUpdate && <TemplateForm 
                key={kategori.id}
                Components={AddKategori}
                setIsOpenForm={setShowUpdate}
                title={'Perbarui Kategori Peta'}
                body={'Perbarui informasi atau ikon untuk kategori peta yang sudah ada.'}
                value={kategori}
                />}
            </AnimatePresence>
        </div>
    )
}
export default ActionManagement