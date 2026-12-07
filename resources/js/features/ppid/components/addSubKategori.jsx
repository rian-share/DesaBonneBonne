import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Tag,
    ChevronDown,
    FolderTree,
    AlignLeft,
    Check,
    CheckCircle2,
} from 'lucide-react';
import { KATEGORI_OPTIONS } from '../utils/helperPpid';
import useAddSubKategori from '../hooks/useAddSubKategori';
import ErrorLabels from '../../../components/errorLabels';
import LoadingSubmit from '../../../components/loadingSubmit';
export default function addSubKategori({
    setIsOpenForm,
    value
}) {
    const [isUpdate, setIsUpdate] = useState(false)
    const {data, submit, setData, processing, errors} = useAddSubKategori(setIsOpenForm, value,setIsUpdate)
    const [showDropDown, setShowDropDown] = useState(false);
    return (
        <form
            onSubmit={e => {
                e.preventDefault()
                submit();
            }}
            onClick={_ => {
                setShowDropDown(false)
            }}
            className="flex-1 overflow-y-auto scrollbar-thin flex flex-col justify-between p-6 space-y-6 bg-bg text-stone-800"
        >
            <div className="space-y-5 relative">
                {processing && LoadingSubmit && <LoadingSubmit />}

                <div className="space-y-1.5">
                    <label htmlFor="kategori_ppid" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        Kategori PPID <span className="text-rose-500">*</span>
                    </label>

                    <div className="relative" onClick={e =>{
                        e.stopPropagation(); 
                        setShowDropDown(!showDropDown)
                    }}>
                        <div className="cursor-pointer">
                            <input
                                type="text"
                                placeholder="Pilih Kategori PPID"
                                readOnly
                                value={data.labelKategori}
                                className="w-full bg-stone-50 border pl-9 pr-9 py-2.5 border-stone-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 cursor-pointer select-none"
                            />
                            <Tag className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <ChevronDown className={`w-4 h-4 text-stone-400 ${showDropDown ? '' : '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200`} />
                        </div>

                        <AnimatePresence>
                            {showDropDown && (
                                <motion.div
                                    key="dropdownKategori"
                                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                    transition={{ duration: 0.15, ease: 'easeOut' }}
                                    className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white border border-stone-200/90 rounded-2xl shadow-xl shadow-stone-900/10 p-1.5 space-y-1"
                                >
                                    {KATEGORI_OPTIONS.map((item) => {
                                        const isSelected = data.kategori_ppid === item.value;
                                        const IconComp = item.icon;

                                        return (
                                            <div
                                                key={item.value}
                                                onClick={_ => {
                                                   setData(page => ({
                                                    ...page,
                                                    labelKategori:item.label,
                                                    kategori_ppid:item.value
                                                   }))
                                                }}
                                                className={`w-full p-2.5 rounded-xl transition flex items-center justify-between gap-3 cursor-pointer ${isSelected
                                                    ? 'bg-primary/10 border border-stone-200/80'
                                                    : 'hover:bg-stone-50'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-2.5 min-w-0">
                                                    <div className="w-7 h-7 rounded-lg bg-stone-100 text-stone-600 flex items-center justify-center shrink-0">
                                                        <IconComp className="w-3.5 h-3.5" />
                                                    </div>
                                                    <div className="truncate">
                                                        <p className="text-xs font-bold text-stone-800 truncate">
                                                            {item.value}
                                                        </p>
                                                        <p className="text-[10px] text-stone-400 truncate">
                                                            {item.desc}
                                                        </p>
                                                    </div>
                                                </div>

                                                {isSelected && (
                                                    <Check className="w-4 h-4 text-primary shrink-0" />
                                                )}
                                            </div>
                                        );
                                    })}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {errors.kategori_ppid && (
                        <ErrorLabels error={errors.kategori_ppid} />
                    )}
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="nama_sub_kategori" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        Nama Sub Kategori <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            id="nama_sub_kategori"
                            type="text"
                            value={data.nama_sub_kategori || ''}
                            onChange={(e) => setData('nama_sub_kategori', e.target.value)}
                            placeholder="Contoh: Laporan Keuangan & APBDes"
                            className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                        />
                        <FolderTree className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.nama_sub_kategori && ErrorLabels && (
                        <ErrorLabels error={errors.nama_sub_kategori} />
                    )}
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="deskripsi" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        Deskripsi Singkat <span className="text-stone-400 font-normal">(Opsional)</span>
                    </label>
                    <div className="relative">
                        <textarea
                            id="deskripsi"
                            rows={3}
                            value={data.deskripsi || ''}
                            onChange={(e) => setData('deskripsi', e.target.value)}
                            placeholder="Penjelasan ringkas mengenai jenis informasi yang dicakup..."
                            className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-medium text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition resize-none"
                        />
                        <AlignLeft className="w-4 h-4 text-stone-400 absolute left-3 top-3 pointer-events-none" />
                    </div>
                    {errors.deskripsi && ErrorLabels && (
                        <ErrorLabels error={errors.deskripsi} />
                    )}
                </div>
            </div>

            <div className="pt-4 border-t border-stone-100 flex items-center justify-end gap-2 shrink-0">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    className="px-4 py-2.5 text-xs font-bold text-stone-600 bg-stone-200 hover:bg-stone-300/80 rounded-xl transition cursor-pointer"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={processing || isUpdate}
                    className="px-5 disabled:bg-primary/70 disabled:p py-2.5 text-xs font-bold text-bg bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{processing ? 'Menyimpan...' : value ? 'Simpan Perubahan' : 'Tambah Sub Kategori'}</span>
                </button>
            </div>
        </form>
    );
}