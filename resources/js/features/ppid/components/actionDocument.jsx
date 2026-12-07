import { useState } from "react";
import IsDeleteConfirm from "../../../components/isDeleteConfirms";
import TemplateForm from "../../../components/templateForm";
import AddDokumenPpid from "./addDocumentsPpid";
import { AnimatePresence } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";
const ActionDocument = ({ item }) => {
    const [showUpdate, setShowUpdate] = useState(false);
    const [showDelete, setShowDelete] = useState(false);

    return (
        <>
            <button
                onClick={_ => setShowUpdate(true)}
                title="Edit Dokumen"
                className="p-1.5 text-stone-400 hover:text-stone-800 hover:bg-stone-100 rounded-lg transition cursor-pointer"
            >
                <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
                onClick={_ => setShowDelete(true)}
                title="Hapus Dokumen"
                className="p-1.5 text-stone-400 hover:text-rose-900 hover:bg-rose-950/10 rounded-lg transition cursor-pointer"
            >
                <Trash2 className="w-3.5 h-3.5" />
            </button>
            <AnimatePresence>
                {
                    showDelete && <IsDeleteConfirm
                        key={'deleteDocument'}
                        dataComponent={['ppid_subKegori']}
                        itemName={item.nama_dokumen}
                        setIsOpenConfirm={setShowDelete}
                        itemId={item.id}
                        title={`Apakah Anda Yakin Ingin Menghapus Document "${item.nama_dokumen}"`}
                        url={'admin.hapus.ppid.dokumen'}
                    />
                }

                {
                    showUpdate && <TemplateForm 
                        key={'updateDocument'}
                        Components={AddDokumenPpid}
                        setIsOpenForm={setShowUpdate}
                        title={'Edit Dokumen PPID'}
                        body={'Perbarui informasi berkas, judul, atau status publikasi dokumen PPID desa.'}
                        value={item}
                    />
                }
            </AnimatePresence>
        </>
    )
}
export default ActionDocument;