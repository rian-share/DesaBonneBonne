import React from "react";
import { ROLE_OPTIONS } from "../utils/helperManagement";
import { ShieldCheck, Tag } from "lucide-react";
const MatriksUserSistem = React.memo(({
    selectedRole,
    setSelectedRole,
    users
}) => {
    const roleCounts = ROLE_OPTIONS.reduce((acc, r) => {
        acc[r.value] = users.filter(u => u.role === r.value).length;
        return acc;
    }, {});
    return (<div className="md:col-span-8 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Klasifikasi Peran (`role` ENUM)</h3>
                    <p className="text-xs font-semibold text-slate-800">Distribusi Jabatan Perangkat Desa</p>
                </div>
            </div>
            {selectedRole !== 'Semua' && (
                <button
                    onClick={() => setSelectedRole('Semua')}
                    className="text-xs font-bold text-primary hover:underline"
                >
                    Reset Filter Peran
                </button>
            )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {ROLE_OPTIONS.map(roleOpt => (
                <div
                    key={roleOpt.value}
                    onClick={() => setSelectedRole(selectedRole === roleOpt.value ? 'Semua' : roleOpt.value)}
                    className={`p-3 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${selectedRole === roleOpt.value ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-slate-200/70 bg-slate-50/50 hover:bg-slate-50'}`}
                >
                    <div className="space-y-0.5">
                        <span className="text-xs font-bold text-slate-800 block truncate">{roleOpt.label}</span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400">
                            <Tag className="w-2.5 h-2.5 text-primary shrink-0" /> {roleOpt.value}
                        </span>
                    </div>
                    <div className="mt-2 text-right">
                        <span className="px-2 py-0.5 rounded-full bg-white text-[10px] font-bold text-slate-600 border border-slate-200 shadow-2xs">
                            {roleCounts[roleOpt.value] || 0} Akun
                        </span>
                    </div>
                </div>
            ))}
        </div>
    </div>)
})
export default MatriksUserSistem;