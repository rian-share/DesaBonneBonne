import React from "react"
import { ArrowDownRight, ArrowUpRight, Sparkles, TrendingDown, TrendingUp, Wallet } from "lucide-react"
import format from "../../../utils/format";
import { sisaAnggaran } from "../hooks/kalkulasiDana";

const DanaUi = React.memo(({ apbsKelompok, selectedYear }) => {
    const totals = sisaAnggaran(apbsKelompok, selectedYear);

    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className={`md:col-span-3 p-6 rounded-3xl flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                totals.netSurplusDefisit >= 0
                    ? 'bg-primary text-bg shadow-xl shadow-stone-900/10'
                    : 'bg-stone-900 text-stone-100 border border-stone-800 shadow-xl'
            }`}>
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-bg/90 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-bg" /> Net Balance APBDes
                    </span>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        totals.netSurplusDefisit >= 0 
                            ? 'bg-bg/15 text-bg border border-bg/20' 
                            : 'bg-stone-800 text-stone-300 border border-stone-700'
                    }`}>
                        {totals.netSurplusDefisit >= 0 ? 'Surplus' : 'Defisit'}
                    </span>
                </div>

                <div className="my-5 space-y-1">
                    <p className="text-2xl font-black tracking-tight">
                        {format.formatRupiah(totals.netSurplusDefisit)}
                    </p>
                    <p className="text-xs text-bg/75 font-medium">
                        Sisa Anggaran TA {selectedYear}
                    </p>
                </div>

                <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs">
                    <span className="text-bg/75">Rasio Pengeluaran</span>
                    <span className="font-bold text-bg">{totals.rasioBelanja}%</span>
                </div>
            </div>

            <div className="md:col-span-3 bg-white p-6 rounded-3xl border border-stone-200/80 shadow-xs flex flex-col justify-between group hover:border-emerald-800/30 transition-all duration-200">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-2xl bg-emerald-900/10 text-emerald-900 flex items-center justify-center font-bold">
                            <TrendingUp className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Pendapatan</span>
                    </div>
                    <span className="text-emerald-900 bg-emerald-900/10 p-1.5 rounded-xl">
                        <ArrowUpRight className="w-4 h-4" />
                    </span>
                </div>

                <div className="my-4">
                    <h3 className="text-xl font-black text-stone-800 tracking-tight">
                        {format.formatRupiah(totals.pendapatan)}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">PADes + Transfer + Lain-lain</p>
                </div>

                <div className="w-full bg-stone-100 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-emerald-900/50 h-full rounded-full" style={{ width: '100%' }}></div>
                </div>
            </div>

            <div className="md:col-span-3 bg-white p-6 rounded-3xl border border-stone-200/80 shadow-xs flex flex-col justify-between group hover:border-amber-900/30 transition-all duration-200">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-2xl bg-amber-900/10 text-amber-950 flex items-center justify-center font-bold">
                            <TrendingDown className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Belanja Desa</span>
                    </div>
                    <span className="text-amber-950 bg-amber-900/10 p-1.5 rounded-xl">
                        <ArrowDownRight className="w-4 h-4" />
                    </span>
                </div>

                <div className="my-4">
                    <h3 className="text-xl font-black text-stone-800 tracking-tight">
                        {format.formatRupiah(totals.belanja)}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">Operasional & Pembangunan</p>
                </div>

                <div className="w-full bg-stone-100 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-amber-900/50 h-full rounded-full" style={{ width: `${totals.rasioBelanja}%` }}></div>
                </div>
            </div>

            <div className="md:col-span-3 bg-white p-6 rounded-3xl border border-stone-200/80 shadow-xs flex flex-col justify-between group hover:border-slate-800/30 transition-all duration-200">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-2xl bg-slate-900/10 text-slate-800 flex items-center justify-center font-bold">
                            <Wallet className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Pembiayaan</span>
                    </div>
                </div>

                <div className="my-4">
                    <h3 className="text-xl font-black text-stone-800 tracking-tight">
                        {format.formatRupiah(totals.pembiayaanNetto)}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">
                        SILPA: {format.formatRupiah(totals.penerimaanPembiayaan)}
                    </p>
                </div>

                <div className="w-full bg-stone-100 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-slate-800/50 h-full rounded-full" style={{ width: '100%' }}></div>
                </div>
            </div>
        </div>
    );
});

export default DanaUi;