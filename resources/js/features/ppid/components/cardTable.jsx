import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    AlertCircle,
    Calendar,
    CheckCircle2,
    ChevronDown,
    FileText,
    Download,
    Eye
} from "lucide-react";
import { useState } from "react";
import ShowDocumentPdf from "../../../components/showPdf";
import { route } from "ziggy-js";
import ActionSubKategori from "./actionSubKategori";
import ActionDocument from "./actionDocument";
const CardTable = React.memo(({
    ppid_subkategori,
    jumlahDocument,
    docu,
}) => {
    const [showDetail, setShowDetail] = useState(false);
    const [showPDF, setShowPdf] = useState(false);
    return (
        <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl border border-stone-200/80 shadow-xs overflow-hidden transition-all duration-200 hover:border-stone-300"
        >
            <div
                onClick={() => setShowDetail(!showDetail)}
                className="p-4 sm:p-5 bg-white hover:bg-stone-50/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer transition select-none"
            >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <button
                        type="button"
                        className="mt-0.5 sm:mt-0 p-1.5 text-stone-400 hover:text-stone-700 rounded-xl transition shrink-0 bg-stone-100"
                    >
                        <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${showDetail ? 'text-primary' : '-rotate-90'
                                }`}
                        />
                    </button>

                    <div className="">
                        <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase tracking-wider bg-stone-100 text-stone-700 border-stone-200">
                                {ppid_subkategori.kategori_ppid}
                            </span>
                            <span className="text-[10px] font-bold text-stone-400">
                                {jumlahDocument} Dokumen
                            </span>
                        </div>
                        <h2 className="font-extrabold text-stone-800 text-sm sm:text-base line-clamp-2 mt-1">
                            {ppid_subkategori.nama_sub_kategori}
                        </h2>
                    </div>
                </div>

                <div className="flex justify-end-safe items-center  sm:justify-end gap-4 shrink-0 pl-9 sm:pl-0 border-t sm:border-t-0  sm:pt-0 border-stone-100">
                   <ActionSubKategori item={ppid_subkategori} />
                </div>
            </div>

            <AnimatePresence>
                {showDetail && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-stone-50/50 border-t border-stone-100"
                    >
                        <div className="p-4 sm:p-5">
                            {docu.length === 0 ? (
                                <div className="py-6 text-center text-xs text-stone-400 font-medium">
                                    Belum ada dokumen terunggah pada sub kategori ini.
                                </div>
                            ) : (
                                <div className="overflow-x-auto scrollbar-thin rounded-2xl border border-stone-200/70 bg-white">
                                    <table className="w-full text-left text-xs sm:text-sm">
                                        <thead>
                                            <tr className="border-b border-stone-200/60 bg-primary/70 text-[10px] font-black text-white uppercase tracking-wider">
                                                <th className="py-3 px-4 text-center">Nama Dokumen (`nama_dokumen`)</th>
                                                <th className="py-3 px-4">Tanggal Terbit</th>
                                                <th className="py-3 px-4 text-center">Unduhan</th>
                                                <th className="py-3 px-4 text-center">Status Publikasi</th>
                                                <th className="py-3 px-4 text-center">Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-stone-100">
                                            {docu.map((doc) => (
                                                <tr key={doc.id} className="hover:bg-stone-50/80 transition-colors">
                                                    <td className="py-3.5 px-4 font-bold text-stone-800 ">
                                                        <div className="flex items-center  gap-2">
                                                            <FileText className="w-4 h-4 text-primary shrink-0" />
                                                            <span className="line-clamp-3">{doc.nama_dokumen}</span>
                                                        </div>
                                                    </td>
                                                    <td className="py-3.5 px-4 text-stone-500 whitespace-nowrap text-xs font-medium">
                                                        <div className="flex items-center gap-1.5">
                                                            <Calendar className="w-3.5 h-3.5 text-stone-400" />
                                                            {doc.tanggal_terbit}
                                                        </div>
                                                    </td>
                                                    <td className="py-3.5 px-4 text-center font-extrabold text-stone-700 whitespace-nowrap">
                                                        {doc.download_count}x
                                                    </td>
                                                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                                                        {doc.is_published ? (
                                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-800 border border-stone-300">
                                                                <CheckCircle2 className="w-3 h-3 text-primary" /> Dipublikasikan
                                                            </span>
                                                        ) : (
                                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-500 border border-stone-200">
                                                                <AlertCircle className="w-3 h-3 text-stone-400" /> Draft
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                                        <div className="flex items-center justify-end gap-1">
                                                            <a
                                                                href={route('download.pdf.ppd.id', doc.id)}
                                                                title="Download Dokumen"
                                                                className="p-1.5 text-stone-400 hover:text-stone-800 hover:bg-stone-100 rounded-lg transition cursor-pointer"
                                                            >
                                                                <Download className="w-3.5 h-3.5" />
                                                            </a>
                                                            <button
                                                                onClick={_ => setShowPdf(true)}
                                                                title="Lihat Dokumen"
                                                                className="p-1.5 text-stone-400 hover:text-stone-800 hover:bg-stone-100 rounded-lg transition cursor-pointer"
                                                            >
                                                                <Eye className="w-3.5 h-3.5" />
                                                            </button>
                                                            <ActionDocument item={doc} />
                                                            <AnimatePresence>
                                                                {
                                                                    showPDF && <ShowDocumentPdf
                                                                        key={`showpdf${doc.id}`}
                                                                        path_pdf={`/storage/${doc.file_path}`}
                                                                        onClose={_ => setShowPdf(false)}
                                                                    />
                                                                }
                                                            </AnimatePresence>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </motion.div>)
}
)
export default CardTable;