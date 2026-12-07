import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import format from "../../../utils/format";
import { AlertCircle, CheckCircle2, ChevronDown, Pencil, Trash2 } from "lucide-react";
import ActionKelompok from "./actionKelompok";
import ActionUraian from "./actionUraian";
const TableKelompok = React.memo(({ 
    kelompok, 
    totalKelompok, 
    jenisBadgeStyle,
}) => {
    const [showRincian, setShowRincian] = useState(false);

    return (
        <motion.div
            key={kelompok.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl border border-stone-200/80 shadow-xs overflow-hidden transition-all duration-200 hover:border-stone-300"
        >
            <div
                onClick={() => setShowRincian(!showRincian)}
                className="p-4 sm:p-5 bg-white hover:bg-stone-50/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition select-none"
            >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <button
                        type="button"
                        className="mt-0.5 sm:mt-0 p-1.5 text-stone-400 hover:text-stone-700 rounded-xl transition shrink-0 bg-stone-100"
                    >
                        <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                                showRincian ? ' text-stone-800' : '-rotate-90'
                            }`}
                        />
                    </button>

                    <div className="truncate">
                        <div className="flex items-center gap-2">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase tracking-wider ${
                                jenisBadgeStyle || 'bg-stone-100 text-stone-700 border-stone-200'
                            }`}>
                                {kelompok.jenis}
                            </span>
                        </div>
                        <h2 className="font-extrabold text-stone-800 text-sm sm:text-base mt-1 truncate">
                            {kelompok.nama_kelompok}
                        </h2>
                    </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0 pl-9 sm:pl-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-stone-100">
                    <div className="text-left sm:text-right">
                        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
                            Total Anggaran
                        </span>
                        <span className="font-black text-sm sm:text-base text-stone-800">
                            {format.formatRupiah(totalKelompok)}
                        </span>
                    </div>
                    <ActionKelompok kelompok={kelompok} /> 
                </div>
            </div>

            <AnimatePresence>
                {showRincian && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-stone-50/50 border-t border-stone-100"
                    >
                        <div className="p-4 sm:p-5">
                            {!kelompok.items || kelompok.items.length === 0 ? (
                                <div className="py-6 text-center text-xs text-stone-400 font-medium">
                                    Belum ada rincian item dalam kelompok ini.
                                </div>
                            ) : (
                                <div className="overflow-x-auto scrollbar-thin rounded-2xl border border-stone-200/70 bg-white">
                                    <table className="w-full text-left text-xs sm:text-sm">
                                        <thead>
                                            <tr className="border-b border-stone-200/60 bg-stone-50/80 text-[10px] font-black text-stone-400 uppercase tracking-wider">
                                                <th className="py-3 px-4">Uraian Rincian APBDes</th>
                                                <th className="py-3 px-4">Anggaran (Rp)</th>
                                                <th className="py-3 px-4 text-center">Status Transparansi</th>
                                                <th className="py-3 px-4 text-right">Opsi</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-stone-100">
                                            {kelompok.items.map((item) => (
                                                <tr
                                                    key={item.id}
                                                    className="hover:bg-stone-50/80 transition-colors"
                                                >
                                                    <td className="py-3.5 px-4 font-bold text-stone-800">
                                                        {item.uraian}
                                                    </td>
                                                    <td className="py-3.5 px-4 font-extrabold text-stone-800 whitespace-nowrap">
                                                        {format.formatRupiah(item.anggaran)}
                                                    </td>
                                                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                                                        {item.is_published ? (
                                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-900/10 text-emerald-900 border border-emerald-900/20">
                                                                <CheckCircle2 className="w-3 h-3 text-emerald-800" /> Dipublikasikan
                                                            </span>
                                                        ) : (
                                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-600 border border-stone-200">
                                                                <AlertCircle className="w-3 h-3 text-stone-400" /> Draft Internal
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                                        <ActionUraian item={item} />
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
        </motion.div>
    );
});

export default TableKelompok;