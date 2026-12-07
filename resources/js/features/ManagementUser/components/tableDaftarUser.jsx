import { Briefcase, CheckCircle2, Edit3, FileSignature, KeyRound, Mail, Phone, Shield, XCircle } from "lucide-react";
import React from "react";
import { ROLE_OPTIONS } from "../utils/helperManagement";
import ActionManagementUser from "./actionManagementUser";
const TableDaftarUser = React.memo(({
    filteredUsers
}) => {
    return (
        <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-left border-collapse rounded-xl overflow-hidden">
                <thead>
                    <tr className="border-b border-slate-200/80 text-[11px] font-bold text-white bg-primary  uppercase tracking-wider">
                        <th className="py-3 px-3">Aparatur</th>
                        <th className="py-3 px-3">Jabatan & Peran</th>
                        <th className="py-3 px-3">NIP / NIPD</th>
                        <th className="py-3 px-3">Kontak & WA</th>
                        <th className="py-3 px-3">Tanda Tangan Digital</th>
                        <th className="py-3 px-3">Status</th>
                        <th className="py-3 px-3 text-center">Aksi</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                    {filteredUsers.length > 0 ? (
                        filteredUsers.map((user) => {
                            const roleLabel = ROLE_OPTIONS.find(r => r.value === user.role)?.label || user.role;

                            return (
                                <tr key={user.id} className="hover:bg-slate-50/80 transition">
                                    {/* Profil & Username */}
                                    <td className="py-3.5 px-3">
                                        <div className="flex items-center gap-3">
                                            {user.foto_profil ? (
                                                <img
                                                    src={`/storage/${user.foto_profil}`}
                                                    alt={user.nama_operator}
                                                    className="w-9 h-9 rounded-xl object-cover ring-2 ring-primary/20 shrink-0"
                                                />
                                            ) : (
                                                <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-sm shrink-0">
                                                    {user.nama_operator.charAt(0)}
                                                </div>
                                            )}
                                            <div>
                                                <span className="font-bold text-slate-900 block">{user.nama_operator}</span>
                                                <span className="text-[11px] text-slate-400 font-mono">@{user.username}</span>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="py-3.5 px-3">
                                        <div className="space-y-0.5">
                                            <span className="text-slate-800 font-bold text-xs block flex items-center gap-1.5">
                                                <Briefcase className="w-3.5 h-3.5 text-primary shrink-0" />
                                                {user.jabatan}
                                            </span>
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono text-[10px]">
                                                <Shield className="w-2.5 h-2.5 text-slate-400" /> {roleLabel} (`{user.role}`)
                                            </span>
                                        </div>
                                    </td>

                                    <td className="py-3.5 px-3">
                                        {user.nip_nipd ? (
                                            <span className="text-slate-700 font-mono text-[11px] block">{user.nip_nipd}</span>
                                        ) : (
                                            <span className="text-slate-400 italic text-[11px]">Belum diatur</span>
                                        )}
                                    </td>

                                    <td className="py-3.5 px-3 space-y-0.5">
                                        <div className="flex items-center gap-1.5 text-[11px] text-slate-700 font-medium">
                                            <Phone className="w-3 h-3 text-primary" /> {user.no_hp || '-'}
                                        </div>
                                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                                            <Mail className="w-3 h-3" /> {user.email}
                                        </div>
                                    </td>

                                    <td className="py-3.5 px-3">
                                        {user.tanda_tangan_path ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-semibold text-[10px] border border-emerald-200/60">
                                                <FileSignature className="w-3.5 h-3.5" /> Tersedia
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 font-semibold text-[10px] border border-amber-200/60">
                                                Belum Diunggah
                                            </span>
                                        )}
                                    </td>

                                    <td className="py-3.5 px-3">
                                        {user.is_active ? (
                                            <span className="inline-flex items-center gap-1 text-emerald-600 font-bold text-[11px]">
                                                <CheckCircle2 className="w-3.5 h-3.5" /> Aktif
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 text-rose-500 font-bold text-[11px]">
                                                <XCircle className="w-3.5 h-3.5" /> Dibekukan
                                            </span>
                                        )}
                                    </td>

                                    <td className="py-3.5 px-3 text-right">
                                       <ActionManagementUser user={user} />
                                    </td>
                                </tr>
                            );
                        })
                    ) : (
                        <tr>
                            <td colSpan="7" className="py-8 text-center text-slate-400 italic">
                                Tidak ada data operator yang sesuai dengan kriteria pencarian.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
})
export default TableDaftarUser;