import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import IsDeleteConfirm from "../../../../components/isDeleteConfirms";
import TemplateForm from "../../../../components/templateForm";
import FormArtikel from "./formArtikel";
import { ARTIKEL_PROPS } from "../hooks/useFormArtikel";

const ActionArtikel = ({ artikel }) => {
    const [isDelete, setIsDelete] = useState(false);
    const [isUpdate, setIsUpdate] = useState(false);
    return (
        <div className="flex items-center gap-1.5 shrink-0">
            <button
                type="button"
                title="Edit"
                onClick={() => setIsUpdate(true)}
                className="p-2 rounded-xl bg-stone-100 hover:bg-primary/10 text-stone-600 hover:text-primary transition cursor-pointer"
            >
                <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
                type="button"
                title="Hapus"
                onClick={() => setIsDelete(true)}
                className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition cursor-pointer"
            >
                <Trash2 className="w-3.5 h-3.5" />
            </button>
            <AnimatePresence>
                {isDelete && (
                    <IsDeleteConfirm
                        key="deleteArtikel"
                        title="Hapus Artikel Ini?"
                        description="Artikel beserta gambar utamanya akan dihapus permanen dan tidak dapat dipulihkan."
                        setIsOpenConfirm={setIsDelete}
                        dataComponent={ARTIKEL_PROPS}
                        itemName={artikel.judul}
                        itemId={artikel.id}
                        url="admin.artikel.delete"
                    />
                )}
                {isUpdate && (
                    <TemplateForm
                        key="updateArtikel"
                        Components={FormArtikel}
                        setIsOpenForm={setIsUpdate}
                        value={artikel}
                        title="Edit Artikel"
                        body="Perbarui isi, kategori, atau status artikel."
                    />
                )}
            </AnimatePresence>
        </div>
    );
};
export default ActionArtikel;
