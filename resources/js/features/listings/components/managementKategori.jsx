import { FolderPlus } from 'lucide-react';
import { iconMarker } from '../../../utils/maps';
import { useState } from 'react';
import ActionManagement from './actionManagement';
const ManagementKategori = ({
    data: kategori,
    setIsModal
}) => {
    const [isDelete, setIsDelete] = useState(false);
    return (
        <>
            <div className={`p-5 sm:p-6 overflow-y-auto scrollbar-thin flex-1 space-y-2.5 ${isDelete && 'invisible'} bg-bg`}>
                {kategori.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-3">
                            <FolderPlus className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-semibold text-slate-700">Belum Ada Kategori</p>
                        <p className="text-xs text-slate-400 mt-1 max-w-[240px]">
                            Tambahkan kategori baru untuk mulai mengelompokkan lokasi penanda pada peta desa.
                        </p>
                    </div>
                ) : (
                    kategori.map((item) => {
                        const Icon = iconMarker.find(v => v.id === item.icon_marker)
                        return (
                            <div
                                key={item.id}
                                className="group p-3.5 rounded-2xl bg-slate-50/70 hover:bg-slate-50 border border-slate-200/60 hover:border-slate-300/80 flex items-center justify-between gap-3 transition-all duration-200"
                            >
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <div className={`w-10 h-10 rounded-xl ${Icon.bgColor}  flex items-center justify-center overflow-hidden flex-shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-200`}>
                                        <Icon.icon className={`w-5 h-5 ${Icon.color}`} />
                                    </div>

                                    <div className="truncate">
                                        <h4 className="text-sm font-bold text-slate-800 truncate">
                                            {item.nama_kategori}
                                        </h4>
                                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-200/70 text-slate-600 mt-0.5">
                                            {item.listings.length ?? 0} Listing Terkait
                                        </span>
                                    </div>
                                </div>
                                <ActionManagement
                                    isDelete={isDelete}
                                    setIsDelete={setIsDelete}
                                    kategori={item}
                                />
                            </div>
                        )
                    })
                )}
            </div>

            <div className="px-6 py-4 border-t border-slate-100 bg-bg shadow-inner flex justify-between items-center shrink-0">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
                    Total <span className="font-bold text-slate-800">{kategori.length}</span> Kategori
                </div>
                <button
                    type="button"
                    onClick={_ => {
                        setIsModal(false);
                    }}
                    className="px-4 py-2 bg-primary/80 hover:opacity-90 active:scale-95 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-primary/20 transition-all"
                >
                    Keluar
                </button>
            </div>
        </>
    )
};

export default ManagementKategori;