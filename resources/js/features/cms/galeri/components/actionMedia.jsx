import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import IsDeleteConfirm from "../../../../components/isDeleteConfirms";
import TemplateForm from "../../../../components/templateForm";
import AddMedia from "./addMedia";
import { GALERI_PROPS } from "../hooks/useAddMedia";

const ActionMedia = ({ media }) => {
    const [isDelete, setIsDelete] = useState(false);
    const [isUpdate, setIsUpdate] = useState(false);
    return (
        <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition">
            <button
                type="button"
                title="Edit"
                onClick={() => setIsUpdate(true)}
                className="p-2 rounded-xl bg-white/90 hover:bg-white text-stone-700 shadow-2xs transition cursor-pointer"
            >
                <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
                type="button"
                title="Hapus"
                onClick={() => setIsDelete(true)}
                className="p-2 rounded-xl bg-white/90 hover:bg-rose-50 text-rose-600 shadow-2xs transition cursor-pointer"
            >
                <Trash2 className="w-3.5 h-3.5" />
            </button>
            <AnimatePresence>
                {isDelete && (
                    <IsDeleteConfirm
                        key="deleteMedia"
                        title="Hapus Media Ini?"
                        description="Media beserta berkasnya akan dihapus permanen dan tidak dapat dipulihkan."
                        setIsOpenConfirm={setIsDelete}
                        dataComponent={GALERI_PROPS}
                        itemName={media.judul}
                        itemId={media.id}
                        url="admin.deleteMedia"
                    />
                )}
                {isUpdate && (
                    <TemplateForm
                        key="updateMedia"
                        Components={AddMedia}
                        setIsOpenForm={setIsUpdate}
                        value={media}
                        title="Edit Media Galeri"
                        body="Perbarui judul, kategori, atau berkas media."
                    />
                )}
            </AnimatePresence>
        </div>
    );
};
export default ActionMedia;
