import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FileText,
    ChevronDown,
    FolderTree,
    Calendar,
    Check,
    CheckCircle2,
    Upload,
    Eye,
    EyeOff,
    File,
    X
} from 'lucide-react';
import ErrorLabels from '../../../components/errorLabels';
import LoadingSubmit from '../../../components/loadingSubmit';
import { usePage } from '@inertiajs/react';
import useAddDocumentsPpid from '../hooks/useAddDocumentsPpid';
import ProgresUpload from '../../../components/progresUpload';
export default function AddDokumenPpid({
    setIsOpenForm,
    value,
}) {
    const { ppid_subKegori } = usePage().props;
    const [isUpdate, setIsUpdate] = useState(false);
    const { data, setData, cancel, processing, progress, errors, submit } = useAddDocumentsPpid(setIsOpenForm, value, ppid_subKegori, setIsUpdate);
    const [showDropDown, setShowDropDown] = useState(false);
    console.log(value)
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                submit();
            }}
            onClick={() => {
                setShowDropDown(false);
            }}
            className="flex-1 overflow-y-auto scrollbar-thin flex flex-col justify-between p-6 space-y-6 bg-bg text-stone-800"
        >
            <div className="space-y-5 relative">
                {processing && LoadingSubmit && <LoadingSubmit />}

                <div className="space-y-1.5">
                    <label htmlFor="ppid_sub_kategori_id" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        Sub Kategori PPID <span className="text-rose-500">*</span>
                    </label>

                    <div
                        className="relative"
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowDropDown(!showDropDown);
                        }}
                    >
                        <div className="cursor-pointer">
                            <input
                                type="text"
                                placeholder="Pilih Sub Kategori Dokumen"
                                readOnly
                                value={data.labelSubKategori || ''}
                                className="w-full bg-stone-50 border pl-9 pr-9 py-2.5 border-stone-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 cursor-pointer select-none"
                            />
                            <FolderTree className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <ChevronDown className={`w-4 h-4 text-stone-400 ${showDropDown ? '' : '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200`} />
                        </div>

                        <AnimatePresence>
                            {showDropDown && (
                                <motion.div
                                    key="dropdownSubKategori"
                                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                    transition={{ duration: 0.15, ease: 'easeOut' }}
                                    className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white border border-stone-200/90 rounded-2xl shadow-xl shadow-stone-900/10 p-1.5 max-h-60 overflow-y-auto space-y-1 custom-scrollbar"
                                >
                                    {ppid_subKegori.length === 0 ? (
                                        <div className="py-4 text-center text-xs text-stone-400 font-medium">
                                            Belum ada sub kategori PPID terdaftar.
                                        </div>
                                    ) : (
                                        ppid_subKegori.map((item) => {
                                            const isSelected = data.ppid_sub_kategori_id === item.id;

                                            return (
                                                <div
                                                    key={item.id}
                                                    onClick={() => {
                                                        setData((page) => ({
                                                            ...page,
                                                            ppid_sub_kategori_id: item.id,
                                                            labelSubKategori: `${item.nama_sub_kategori} (${item.kategori_ppid})`
                                                        }));
                                                    }}
                                                    className={`w-full p-2.5 rounded-xl transition flex items-center justify-between gap-3 cursor-pointer ${isSelected
                                                        ? 'bg-primary/10 border border-stone-200/80'
                                                        : 'hover:bg-stone-50'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-2.5 min-w-0">
                                                        <span className="px-2 py-0.5 rounded-full text-[9px] font-black border uppercase tracking-wider bg-stone-100 text-stone-700 border-stone-200 shrink-0">
                                                            {item.kategori_ppid}
                                                        </span>
                                                        <span className="text-xs font-bold text-stone-800 truncate">
                                                            {item.nama_sub_kategori}
                                                        </span>
                                                    </div>

                                                    {isSelected && (
                                                        <Check className="w-4 h-4 text-primary shrink-0" />
                                                    )}
                                                </div>
                                            );
                                        })
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {errors.ppid_sub_kategori_id && ErrorLabels && (
                        <ErrorLabels error={errors.ppid_sub_kategori_id} />
                    )}
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="nama_dokumen" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        Nama / Judul Dokumen <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            id="nama_dokumen"
                            type="text"
                            value={data.nama_dokumen || ''}
                            onChange={(e) => setData('nama_dokumen', e.target.value)}
                            placeholder="Contoh: Laporan Realisasi APBDes TA 2026"
                            className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                        />
                        <FileText className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.nama_dokumen && ErrorLabels && (
                        <ErrorLabels error={errors.nama_dokumen} />
                    )}
                </div>

                <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        File Berkas Dokumen (PDF/DOC) <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            id="file_upload"
                            type="file"
                            accept=".pdf"
                            onChange={(e) => {
                                const selectedFile = e.target.files[0];
                                if (selectedFile) {
                                    const sizeInMB = (selectedFile.size / (1024 * 1024)).toFixed(2) + ' MB';
                                    setData(page => ({
                                        ...page,
                                        file_path: selectedFile,
                                        file_size: sizeInMB,
                                        file_name: selectedFile.name
                                    }))
                                }
                            }}
                            className="hidden"
                        />

                        {data.file_name ? (
                            <div className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                        <File className="w-4 h-4" />
                                    </div>
                                    <div className="truncate">
                                        <p className="text-xs font-bold text-stone-800 truncate">{data.file_name}</p>
                                        <p className="text-[10px] text-stone-400 font-medium">{data.file_size}</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setData((prev) => ({ ...prev, file_path: null, file_name: '', file_size: '' }))}
                                    className="p-1 hover:bg-stone-200 text-stone-400 hover:text-stone-700 rounded-lg transition"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <label
                                htmlFor="file_upload"
                                className="w-full border-2 border-dashed border-stone-200 hover:border-stone-400 bg-stone-50 hover:bg-stone-100/70 py-4 px-4 rounded-xl flex flex-col items-center justify-center cursor-pointer transition text-center space-y-1"
                            >
                                <Upload className="w-5 h-5 text-stone-400" />
                                <span className="text-xs font-bold text-stone-700">Pilih Berkas Dokumen</span>
                                <span className="text-[10px] text-stone-400">Format PDF, DOCX, XLSX (Maks. 10MB)</span>
                            </label>
                        )}
                    </div>
                    {errors.file_path && (
                        <ErrorLabels error={errors.file} />
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label htmlFor="tanggal_terbit" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                            Tanggal Terbit <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                id="tanggal_terbit"
                                type="date"
                                value={data.tanggal_terbit || ''}
                                onChange={(e) => setData('tanggal_terbit', e.target.value)}
                                className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                            />
                            <Calendar className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        {errors.tanggal_terbit && ErrorLabels && (
                            <ErrorLabels error={errors.tanggal_terbit} />
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                            Status Publikasi
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => setData('is_published', 1)}
                                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${!!data.is_published !== false
                                    ? 'bg-primary text-bg border-primary shadow-xs'
                                    : 'bg-stone-50 border-stone-200 text-stone-500 hover:bg-stone-100'
                                    }`}
                            >
                                <Eye className="w-3.5 h-3.5" />
                                Publik
                            </button>
                            <button
                                type="button"
                                onClick={() => setData('is_published', 0)}
                                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${!!data.is_published === false
                                    ? 'bg-stone-200 border-stone-400 text-stone-800 shadow-xs'
                                    : 'bg-stone-50 border-stone-200 text-stone-500 hover:bg-stone-100'
                                    }`}
                            >
                                <EyeOff className="w-3.5 h-3.5" />
                                Draft
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-4 border-t border-stone-100 flex items-center justify-end gap-2 shrink-0">
                {!progress ?
                    <> <button
                        type="button"
                        onClick={() => setIsOpenForm(false)}
                        className="px-4 py-2.5 text-xs font-bold text-stone-600 bg-stone-200 hover:bg-stone-300/80 rounded-xl transition cursor-pointer"
                    >
                        Batal
                    </button>
                        <button
                            type="submit"
                            disabled={processing || isUpdate}
                            className="px-5 disabled:bg-primary/70 py-2.5 text-xs font-bold text-bg bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>{value ? 'Simpan Perubahan' : 'Unggah Dokumen'}</span>
                        </button>
                    </>
                    :
                   <ProgresUpload progress={progress} cancel={cancel} />
                }
            </div>
        </form>
    );
}