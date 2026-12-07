import { Users } from "lucide-react";
import React from "react";
const RingkasanAkunOperator = React.memo(({
    users = []
}) => {
    console.log(users)
    const activeUsersCount = users?.filter(v => !!v.is_active === true).length
    const inactiveUsersCount = users?.filter(v => !!v.is_active === false).length
    return (
        <div className="md:col-span-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                    <Users className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Operator</h3>
                    <p className="text-xl font-black text-slate-800 mt-0.5">{users?.length} Akun Terdaftar</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3 my-5">
                <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">Status Aktif</span>
                    <span className="text-2xl font-black text-emerald-700 mt-0.5 block">{activeUsersCount}</span>
                    <span className="text-[10px] text-emerald-600">Dapat Akses Sistem</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-50/60 border border-rose-100">
                    <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider block">Dibekukan</span>
                    <span className="text-2xl font-black text-rose-700 mt-0.5 block">{inactiveUsersCount}</span>
                    <span className="text-[10px] text-rose-500">Akses Dinonaktifkan</span>
                </div>
            </div>

            <div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-1.5">
                    <span>Proporsi Akun Aktif</span>
                    <span>{Math.round((activeUsersCount / (users?.length || 1)) * 100)}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden flex">
                    <div
                        className="bg-primary h-full transition-all duration-300"
                        style={{ width: `${(activeUsersCount / (users?.length || 1)) * 100}%` }}
                    ></div>
                    <div
                        className="bg-slate-300 h-full transition-all duration-300"
                        style={{ width: `${(inactiveUsersCount / (users?.length || 1)) * 100}%` }}
                    ></div>
                </div>
            </div>
        </div>)
})
export default RingkasanAkunOperator;