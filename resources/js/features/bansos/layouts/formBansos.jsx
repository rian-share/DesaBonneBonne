import React from 'react';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import FormTambahProgramsBansos from '../components/formTambahProgramsBansos';
import UsulBansosModal from '../components/usulanBansos';
const FormBansos = ({ setIsFormOpen, title, subTitle, tabActive, penerima_bansos }) => {
    const modalActive = () => {
        switch (tabActive) {
            case ('tambahPrograms'):
                return <FormTambahProgramsBansos setIsOpenForm={setIsFormOpen} />
            case 'updateUsulan':
            case 'tambahUsulan':
                return <UsulBansosModal setIsOpenForm={setIsFormOpen} idBansos={penerima_bansos?.bansos_program_id} nik={penerima_bansos?.penduduk?.nik} alasan_usulan={penerima_bansos?.alasan_usulan} skor_kelayakan={penerima_bansos?.skor_kelayakan} id={penerima_bansos?.id}/>
            default:
                return null;
        }
    }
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
                className="relative w-full max-w-2xl max-h-[80vh] flex flex-col bg-bg rounded-3xl shadow-2xl overflow-hidden my-auto"
            >
                {/* Header Modal */}
                <div className="px-6 py-4 sm:py-5 bg-primary text-white relative flex items-center justify-between shrink-0">
                    <div className="absolute left-0 top-0 w-48 h-full pointer-events-none" />

                    <div className="flex items-center gap-3.5 relative z-10">
                        <div className="w-15 h-15 overflow-hidden rounded-2xl flex items-center justify-center p-2 shrink-0">
                            <img
                                src="/img/Logo_Kementerian_Desa_dan_Pembangunan_Daerah_Tertinggal_Republik_Indonesia_(2024).svg.webp"
                                alt="Logo Desa"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-base sm:text-lg tracking-tight text-white">
                                    {title}
                                </h3>
                            </div>
                            <p className="text-xs text-white/80 mt-0.5">
                                {subTitle}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsFormOpen({})}
                        className="p-2 text-white hover:text-primary hover:bg-bg rounded-xl transition-colors shrink-0 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                    {modalActive()}
            </motion.div>
        </motion.div>,
        document.body
    );
}
export default FormBansos;