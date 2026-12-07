import { useState } from 'react';
import { usePage } from '@inertiajs/react';
import { FileText, Coins, Layers, Eye, EyeOff, CheckCircle2, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAddRincian from '../hooks/useAddRincian';
import LoadingSubmit from '../../../components/loadingSubmit';
import ErrorLabels from '../../../components/errorLabels';
const AddRincian = ({ setIsOpenForm, value }) => {
    const { apbsKelompok = [] } = usePage().props;
    const [showDropDown, setShowDropDown] = useState(false);
    const [isUpdate, setIsUpdate] = useState(false)
    const { data, setData, processing, submit, errors } = useAddRincian(setIsOpenForm, value, apbsKelompok, setIsUpdate)
    console.log(data.is_published)
    return (
        <form
            onSubmit={submit}
            className="flex-1 overflow-y-auto scrollbar-thin flex flex-col justify-between p-6 space-y-6 bg-bg text-slate-800"
        >
            <div className="space-y-5 relative">
                {processing && <LoadingSubmit />}
                <div className="space-y-1.5">
                    <label htmlFor="kelompok_id" className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Kelompok Anggaran Induk <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative" onClick={_ => setShowDropDown(!showDropDown)} >
                        <div className="cursor-pointer">
                            <input
                                type="text"
                                placeholder="Pilih Kelompok APBS"
                                readOnly
                                value={data.nama_kelompok}
                                className="w-full bg-slate-50 border pl-9 pr-9 py-2.5 border-slate-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400 cursor-pointer select-none"
                            />
                            <Layers className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <ChevronDown className={`w-4 h-4 text-slate-400 ${showDropDown || '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none`} />
                        </div>
                        <AnimatePresence>
                            {showDropDown && (
                                <motion.div
                                    key={'dropdownKelompok'}
                                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                    transition={{ duration: 0.15, ease: 'easeOut' }}
                                    className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white border border-slate-200/90 rounded-2xl shadow-xl shadow-slate-900/10 p-1.5 max-h-60 overflow-y-auto space-y-1 custom-scrollbar"
                                >
                                    {apbsKelompok.length === 0 ? (
                                        <div className="py-4 text-center text-xs text-slate-400 font-medium">
                                            Belum ada kelompok APBDes terdaftar.
                                        </div>
                                    ) : (
                                        apbsKelompok.map((item) => {
                                            const isSelected = data.kelompok_id === item.id;

                                            const badgeStyle =
                                                item.jenis === 'Pendapatan'
                                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                                                    : item.jenis === 'Belanja'
                                                        ? 'bg-amber-50 text-amber-700 border-amber-200/80'
                                                        : 'bg-blue-50 text-blue-700 border-blue-200/80';

                                            return (
                                                <div
                                                    onClick={_ => {
                                                        setData(data => ({
                                                            ...data,
                                                            kelompok_id: item.id,
                                                            nama_kelompok: `(${item.jenis}) ${item.nama_kelompok} TA ${item.tahun_anggaran}`
                                                        }));
                                                    }}
                                                    key={item.id}
                                                    className={`w-full p-2.5 rounded-xl transition flex items-center justify-between gap-3 cursor-pointer ${isSelected
                                                        ? 'bg-primary/10 border border-slate-200/80'
                                                        : 'hover:bg-slate-50'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-2.5 min-w-0">
                                                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black border uppercase tracking-wider shrink-0 ${badgeStyle}`}>
                                                            {item.jenis}
                                                        </span>
                                                        <span className="text-xs font-bold text-slate-800 truncate">
                                                            {item.nama_kelompok}
                                                        </span>
                                                        <span className="text-[10px] font-medium text-slate-400 shrink-0">
                                                            TA {item.tahun_anggaran}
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
                            )
                            }
                        </AnimatePresence>
                    </div>
                    {errors.kelompok_id && (
                        <ErrorLabels error={errors.kelompok_id} />
                    )}
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="uraian" className="block text-xs font-bold text-slate-500">
                        Uraian Rincian APBDes <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            id="uraian"
                            type="text"
                            value={data.uraian}
                            onChange={(e) => setData('uraian', e.target.value)}
                            placeholder="Contoh: Pembangunan Jalan Tani Dusun II"
                            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white transition"
                        />
                        <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.uraian && (
                        <ErrorLabels error={errors.uraian} />
                    )}
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="anggaran" className="block text-xs font-bold text-slate-500">
                        Nominal Anggaran (Rp) <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            id="anggaran"
                            type="number"
                            step="1000"
                            min="0"
                            value={data.anggaran}
                            onChange={(e) => setData('anggaran', e.target.value)}
                            placeholder="Contoh: 150000000"
                            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-mono font-bold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white transition"
                        />
                        <Coins className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.anggaran && (
                        <ErrorLabels error={errors.anggaran} />
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-500">
                            Status Publikasi
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => setData('is_published', true)}
                                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${!!data.is_published
                                    ? 'bg-primary/70 border-primary text-white shadow-xs'
                                    : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                                    }`}
                            >
                                <Eye className="w-3.5 h-3.5" />
                                Publik
                            </button>
                            <button
                                type="button"
                                onClick={() => setData('is_published', false)}
                                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${!!!data.is_published
                                    ? 'bg-slate-200 border-slate-400 text-slate-800 shadow-xs'
                                    : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                                    }`}
                            >
                                <EyeOff className="w-3.5 h-3.5" />
                                Draft
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2 shrink-0">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    className="px-4 py-2.5 text-xs font-bold text-slate-600 bg-gray-300 hover:bg-slate-200 rounded-xl transition cursor-pointer"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={processing || isUpdate}
                    className="px-5 disabled:cursor-not-allowed disabled:bg-primary/70 py-2.5 text-xs font-bold text-white bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{processing ? 'Menyimpan...' : value ? 'Simpan Rincian' : 'Tambah Rincian'}</span>
                </button>
            </div>
        </form>
    );
};

export default AddRincian;