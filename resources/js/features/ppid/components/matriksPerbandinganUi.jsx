import React from "react";
import { useCariMatriks } from "../hooks/useManagementDocumentPpid";
import { BookOpen, Clock, Download } from "lucide-react";
const MatriksPerbandinganUi = React.memo(({
    ppid_subKategori
}) => {
    const {
        totalDocs,
        totalDownloads,
        berkalaCount,
        sertaMertaCount,
        setiapSaatCount
    } = useCariMatriks(ppid_subKategori);
    return (
        <>
            <div className="md:col-span-4 bg-primary text-bg p-6 rounded-3xl flex flex-col justify-between relative overflow-hidden shadow-xl shadow-stone-900/10 min-h-[220px]">
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-bg/80 flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4" /> Total Arsip Dokumen
                    </span>
                    <span className="px-2.5 py-1 bg-bg/15 text-bg border border-bg/20 rounded-full text-[10px] font-black uppercase tracking-wider">
                        Aktif
                    </span>
                </div>

                <div className="my-4 space-y-1">
                    <p className="text-4xl sm:text-5xl font-black tracking-tight">
                        {totalDocs}
                    </p>
                    <p className="text-xs text-bg/75 font-medium">
                        Dokumen terdaftar dalam sistem PPID
                    </p>
                </div>

                <div className="pt-4 border-t border-bg/20 flex items-center justify-between text-xs">
                    <span className="text-bg/75 flex items-center gap-1">
                        <Download className="w-3.5 h-3.5" /> Total Unduhan Publik
                    </span>
                    <span className="font-extrabold text-bg">{totalDownloads}x</span>
                </div>
            </div>

            <div className="md:col-span-8 bg-white p-6 rounded-3xl border border-stone-200/80 shadow-xs flex flex-col justify-between hover:border-stone-300 transition duration-200">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-2xl bg-stone-100 text-primary flex items-center justify-center font-bold">
                            <Clock className="w-4 h-4" />
                        </div>
                        <div>
                            <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider">Distribusi Kategori Informasi</h3>
                            <p className="text-xs font-semibold text-stone-800">Proporsi Klasifikasi Dokumen Publik</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3 my-4">
                    <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-100">
                        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Berkala</span>
                        <span className="text-xl font-black text-stone-800 mt-0.5 block">{berkalaCount}</span>
                        <span className="text-[10px] text-stone-500">Laporan Rutin</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-100">
                        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Serta Merta</span>
                        <span className="text-xl font-black text-stone-800 mt-0.5 block">{sertaMertaCount}</span>
                        <span className="text-[10px] text-stone-500">Darurat / Cepat</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-100">
                        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Setiap Saat</span>
                        <span className="text-xl font-black text-stone-800 mt-0.5 block">{setiapSaatCount}</span>
                        <span className="text-[10px] text-stone-500">Akses Terbuka</span>
                    </div>
                </div>

                <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden flex">
                    <div
                        className="bg-primary h-full transition-all duration-300"
                        style={{ width: `${(berkalaCount / (totalDocs || 1)) * 100}%` }}
                        title="Berkala"
                    ></div>
                    <div
                        className="bg-stone-500 h-full transition-all duration-300"
                        style={{ width: `${(sertaMertaCount / (totalDocs || 1)) * 100}%` }}
                        title="Serta Merta"
                    ></div>
                    <div
                        className="bg-stone-300 h-full transition-all duration-300"
                        style={{ width: `${(setiapSaatCount / (totalDocs || 1)) * 100}%` }}
                        title="Setiap Saat"
                    ></div>
                </div>
            </div>
        </>

    );
})
export default MatriksPerbandinganUi;