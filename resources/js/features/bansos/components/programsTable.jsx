import React from 'react';
import { Plus, PackageX, Pencil, Trash2 } from 'lucide-react';
import NoDataState from '../../../components/noDataState';
const ProgramsTable = React.memo(({ setIsFormOpen, programs = [] }) => {
    return (<div className="bg-white animate-fadeIn rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4">
            <div>
                <h3 className="font-semibold text-slate-900 text-base leading-snug">
                    Daftar Program Bantuan Sosial
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                    Master data program bantuan sosial yang aktif di desa
                </p>
            </div>
            <button
                onClick={() => setIsFormOpen({
                    tabActive: 'tambahPrograms',
                    title: 'Tambah Program Bansos Baru',
                    subTitle: 'Masukkan master data program bantuan sosial beserta sumber dana dan alokasi kuota'
                })}
                type="button"
                className="w-full sm:w-auto px-4 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm shadow-primary/20 shrink-0"
            >
                <Plus className="w-4 h-4" />
                <span>Tambah Program Bansos</span>
            </button>
        </div>

        <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50/80 text-slate-700 font-semibold border-b border-slate-100">
                    <tr>
                        <th className="py-3.5 px-4 sm:px-5">Nama Program</th>
                        <th className="py-3.5 px-4 sm:px-5">Sumber Dana</th>
                        <th className="py-3.5 px-4 sm:px-5">Tahun Anggaran</th>
                        <th className="py-3.5 px-4 sm:px-5">Kuota & Keterisian</th>
                        <th className="py-3.5 px-4 sm:px-5 text-center">Aksi Program</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {programs.length > 0 ? programs.map((prog) => (
                        <tr key={prog.id} className="hover:bg-slate-50/60 transition-colors">
                            <td className="py-4 px-4 sm:px-5 font-semibold text-slate-900">{prog.nama_program}</td>
                            <td className="py-4 px-4 sm:px-5 font-medium text-slate-700">{prog.sumber_dana}</td>
                            <td className="py-4 px-4 sm:px-5 text-slate-600">{prog.tahun}</td>

                            <td className="py-4 px-4 sm:px-5 whitespace-nowrap">
                                {prog.kuota ? (
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold text-slate-800">{prog.penerima_bansos.length} / {prog.kuota} KK</span>
                                            <span className="text-xs text-slate-400">({Math.round((prog.penerima_bansos.length / prog.kuota) * 100)}%)</span>
                                        </div>
                                        <div className="w-36 bg-slate-100 h-1.5 rounded-full overflow-hidden mt-1">
                                            <div
                                                className="bg-emerald-500 h-full rounded-full transition-all"
                                                style={{ width: `${Math.min(100, Math.round((prog.penerima_bansos.length / prog.kuota) * 100))}%` }}
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <span className="font-semibold text-slate-800">{prog.penerima_bansos.length} KK Terdaftar</span>
                                        <span className="block text-xs text-slate-400">Tanpa Batasan Kuota Desa</span>
                                    </div>
                                )}
                            </td>

                            <td className="py-4 px-4 sm:px-5 text-center whitespace-nowrap">
                                <div className="flex justify-center items-center gap-2">
                                    <button title="Edit Program" className="p-1.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer">
                                        <Pencil className="w-4 h-4" />
                                    </button>
                                    <button title="Hapus Program" className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg transition-colors cursor-pointer">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    )) :
                        <NoDataState title={' Belum Ada Program Bansos'} body={'Belum ada program bantuan sosial yang dibuat atau terdaftar di sistem saat ini. Silakan buat program baru untuk memulai.'} Icon={PackageX} />
                    }
                </tbody>
            </table>
        </div>
    </div>)
});
export default ProgramsTable;