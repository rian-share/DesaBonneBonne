import { Edit3, Trash2 } from "lucide-react";
import IsDeleteConfirm from "../../../components/isDeleteConfirms";
import { useState } from "react";
import { AnimatePresence } from 'framer-motion';
import TemplateForm from "../../../components/templateForm";
import AddListings from "./addListings";
const ActionListings = ({ item }) => {
    const [isDelete, setIsDelete] = useState(false);
    const [showUpdate, setShowUpdate] = useState(false);
    const data = { ...item }
    delete data.foto_json
    delete data.category_id
    console.log(data)
    return (
        <>
            <button onClick={e => {
                e.stopPropagation()
                setShowUpdate(true)
            }} className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition border border-transparent hover:border-amber-200">
                <Edit3 className="w-4 h-4" />
            </button>
            <button onClick={e => {
                e.stopPropagation()
                setIsDelete(true)
            }} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition border border-transparent hover:border-rose-200">
                <Trash2 className="w-4 h-4" />
            </button>
            <AnimatePresence>
                {isDelete && <IsDeleteConfirm
                    key={'deleteConfirm'}
                    itemId={item.id}
                    itemName={item.nama_listing}
                    url={'admin.hapus.data.listing'}
                    dataComponent={['listings', 'kategori']}
                    setIsOpenConfirm={setIsDelete}
                    title="Anda Yakin Ingin Menghapus Data Listing"
                />}
                {showUpdate && <TemplateForm
                    Components={AddListings}
                    title={'Form Perubahan Data Listing'}
                    body={'Lengkapi atau perbarui formulir di bawah ini untuk memperbarui data yang tersimpan di database.'}
                    setIsOpenForm={setShowUpdate}
                    value={{
                        ...data,
                        kategori_name: data.kategori.nama_kategori,
                        kategori: item.category_id,
                        foto: item.foto_json.foto
                    }}
                    key={'update listing'}
                />}
            </AnimatePresence>
        </>
    )
}
export default ActionListings;