import React, { useState } from "react"
import useFilterKelompoks from "../hooks/filter";
import TableKelompok from "./tableKelompok";
import { Search, SlidersHorizontal } from "lucide-react";
const UIKelompok = React.memo(({ apbsKelompok, selectedTahun }) => {
    const [activeTab, setActiveTab] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');
    const data = useFilterKelompoks(apbsKelompok, activeTab, selectedTahun, searchQuery);
    return (
        <>
            <div className="bg-white p-3.5 sm:p-4 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl overflow-x-auto no-scrollbar">
                    {['Semua', 'Pendapatan', 'Belanja', 'Pembiayaan'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-150 whitespace-nowrap ${activeTab === tab
                                ? 'bg-primary text-white shadow-sm'
                                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}\
                </div>

                <div className="relative w-full md:w-80">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari kelompok atau uraian..."
                        className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition"
                    />
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
            </div>

            <div className="space-y-4">
                {data.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 border border-slate-200/80 text-center space-y-3">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                            <SlidersHorizontal className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-800 text-base">Rincian APBDes Tidak Ditemukan</h3>
                        <p className="text-xs text-slate-400 max-w-sm mx-auto">
                            Tidak ada data kelompok atau item rincian yang cocok dengan pencarian pada TA {selectedTahun}.
                        </p>
                    </div>
                ) : (
                    data.map((kelompok) => {
                        const totalKelompok = kelompok.items?.reduce((acc, curr) => acc + Number(curr.anggaran), 0) || 0;

                        const jenisBadgeStyle =
                            kelompok.jenis === 'Pendapatan'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : kelompok.jenis === 'Belanja'
                                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                                    : 'bg-blue-50 text-blue-700 border-blue-200';

                        return (
                            <TableKelompok
                                key={kelompok.nama_kelompok}
                                kelompok={kelompok}
                                totalKelompok={totalKelompok}
                                jenisBadgeStyle={jenisBadgeStyle} />
                        );
                    })
                )}
            </div>
        </>
    )
})
export default UIKelompok;