import { createPortal } from 'react-dom';
import { Document, Page, pdfjs } from 'react-pdf';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Loader2, X, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
).toString();

const ShowDocumentPdf = ({ path_pdf, title = "Pratinjau Dokumen PDF", onClose }) => {
    const [jumlahHalaman, setJumlahHalaman] = useState(null);
    const [halamanAwal, setHalamanAwal] = useState(1);

    if (!path_pdf) return null;

    return createPortal(
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-900/60 backdrop-blur-md"
        >
            <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl max-h-[90vh] bg-stone-50 border border-stone-200/90 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            >
                <div className="bg-primary text-white backdrop-blur-sm border-b border-stone-200/80 px-6 py-4 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20">
                            <img src="/img/Logo_Kementerian_Desa_dan_Pembangunan_Daerah_Tertinggal_Republik_Indonesia_(2024).svg.webp" alt="logo" />
                        </div>
                        <div className="truncate">
                            <span className="text-[10px] font-bold tracking-wider uppercase block">
                                PPID Dokumen Viewer
                            </span>
                            <h3 className="text-sm font-bold truncate">
                                {title}
                            </h3>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="p-2 text-white hover:text-stone-700 hover:bg-stone-100 rounded-2xl transition cursor-pointer shrink-0 border border-transparent hover:border-stone-200"
                        title="Tutup Modal"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex-1 p-1 sm:p-6 bg-stone-100/60 flex justify-center items-center h-full border-4">
                    <div className="bg-white rounded-2xl shadow-sm border border-stone-200/80 p-1.5 sm:p-4 max-w-full h-full overflow-scroll scrollbar-thin flex justify-center items-center">
                        <Document
                            file={path_pdf}
                            onLoadSuccess={({ numPages }) => setJumlahHalaman(numPages)}
                            loading={
                                <div className="flex flex-col items-center gap-3 py-16 px-8 text-stone-500">
                                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                                    <span className="text-xs font-semibold">Memuat Pratinjau Dokumen...</span>
                                </div>
                            }
                            error={
                                <div className="flex flex-col items-center gap-2 py-16 px-8 text-rose-500">
                                    <AlertCircle className="w-8 h-8" />
                                    <span className="text-xs font-semibold">Gagal memuat dokumen PDF. Pastikan URL berkas valid.</span>
                                </div>
                            }
                        >
                            <Page
                                pageNumber={halamanAwal}
                                renderTextLayer={false}
                                renderAnnotationLayer={false}
                                className="shadow-md rounded-xl max-w-full [&_canvas]:!w-full [&_canvas]:!h-auto border border-stone-100"
                            />
                        </Document>
                    </div>
                </div>

                {jumlahHalaman && (
                    <div className="bg-white/80 backdrop-blur-sm border-t border-stone-200/80 px-6 py-3.5 flex items-center justify-between shrink-0">
                        <span className="text-xs font-medium text-stone-500 hidden sm:inline">
                            Gunakan tombol navigasi untuk berpindah halaman
                        </span>

                        <div className="flex items-center gap-3 mx-auto sm:mx-0 bg-stone-100/80 p-1.5 rounded-2xl border border-stone-200/70 shadow-xs">
                            <button
                                type="button"
                                disabled={halamanAwal <= 1}
                                onClick={() => setHalamanAwal(prev => prev - 1)}
                                className="p-1.5 rounded-xl bg-white text-stone-600 hover:text-stone-900 shadow-xs border border-stone-200/60 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-stone-50 transition cursor-pointer"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>

                            <span className="text-xs font-bold text-stone-700 px-2 min-w-[110px] text-center">
                                Halaman {halamanAwal} dari {jumlahHalaman}
                            </span>

                            <button
                                type="button"
                                disabled={halamanAwal >= jumlahHalaman}
                                onClick={() => setHalamanAwal(prev => prev + 1)}
                                className="p-1.5 rounded-xl bg-white text-stone-600 hover:text-stone-900 shadow-xs border border-stone-200/60 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-stone-50 transition cursor-pointer"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
            </motion.div>
        </motion.div>,
        document.body
    );
};

export default ShowDocumentPdf;