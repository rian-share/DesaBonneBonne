import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import IsDeleteConfirm from "../../../../components/isDeleteConfirms";
import TemplateForm from "../../../../components/templateForm";
import FormPotensi from "./formPotensi";
import { POTENSI_PROPS } from "../hooks/useFormPotensi";

const ActionPotensi = ({ potensi }) => {
    const [isDelete, setIsDelete] = useState(false);
    const [isUpdate, setIsUpdate] = useState(false);
    return (
        <div className="flex items-center gap-1.5 shrink-0">
            <button
                type="button"
                title="Edit"
                aria-label={`Edit ${potensi.judul}`}
                onClick={() => setIsUpdate(true)}
                className="p-2 rounded-xl bg-stone-100 hover:bg-primary/10 text-stone-600 hover:text-primary transition cursor-pointer"
            >
                <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
                type="button"
                title="Hapus"
                aria-label={`Hapus ${potensi.judul}`}
                onClick={() => setIsDelete(true)}
                className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition cursor-pointer"
            >
                <Trash2 className="w-3.5 h-3.5" />
            </button>
            <AnimatePresence>
                {isDelete && (
                    <IsDeleteConfirm
                        key="deletePotensi"
                        title="Hapus Potensi Ini?"
                        description="Halaman potensi beserta gambarnya akan dihapus permanen dan tidak dapat dipulihkan."
                        setIsOpenConfirm={setIsDelete}
                        dataComponent={POTENSI_PROPS}
                        itemName={potensi.judul}
                        itemId={potensi.id}
                        url="admin.potensi.delete"
                    />
                )}
                {isUpdate && (
                    <TemplateForm
                        key="updatePotensi"
                        Components={FormPotensi}
                        setIsOpenForm={setIsUpdate}
                        value={potensi}
                        title="Edit Potensi Desa"
                        body="Perbarui judul, kategori, gambar, isi, atau status tampil potensi."
                    />
                )}
            </AnimatePresence>
        </div>
    );
};
export default ActionPotensi;
