import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const TemplateModalManagement = ({
    setIsOpenForm,
    data,
    Component,
    title = 'Manajemen Kategori Peta',
    body = 'Kelola daftar kategori, perbarui ikon penanda, atau hapus kategori lokasi desa.'
}) => {
    return createPortal(
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/40 backdrop-blur-md overflow-y-auto scrollbar-thin"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="relative w-full max-w-2xl max-h-[85vh] flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden my-auto border border-slate-200/20"
            >
                <div className="px-6 py-4 sm:py-5 bg-primary text-white relative flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3.5 relative z-10">
                        <div className="w-12 h-12 overflow-hidden rounded-2xl flex items-center justify-center bg-white/10 shrink-0">
                            <img
                                src="/img/Logo_Kementerian_Desa_dan_Pembangunan_Daerah_Tertinggal_Republik_Indonesia_(2024).svg.webp"
                                alt="Logo Desa"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div>
                            <h3 className="font-semibold text-base sm:text-lg tracking-tight text-white">
                                {title}
                            </h3>
                            <p className="text-xs text-white/80 mt-0.5">
                                {body}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsOpenForm(false)
                        }}
                        className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors shrink-0 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <Component data={data} setIsModal={setIsOpenForm} />
            </motion.div>
        </motion.div>,
        document.body
    );
};

export default TemplateModalManagement;