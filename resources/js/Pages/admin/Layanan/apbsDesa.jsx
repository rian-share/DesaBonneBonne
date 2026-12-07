import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AdminLayout from '../../../Layouts/adminLayout';
import TemplateForm from '../../../components/templateForm';
import AddKelompok from '../../../features/apbs/components/addKelompok';
import AddRincian from '../../../features/apbs/components/addRincian';
import DanaUi from '../../../features/apbs/components/danaUI';
import { Deferred, Head } from '@inertiajs/react';
import SkeletonApbsDesa from '../../../features/apbs/components/skeletonApbsDesa';
import { usePecahTahun } from '../../../features/apbs/hooks/filter';
import UIKelompok from '../../../features/apbs/components/uiKelompok';
import SkeletonDua from '../../../features/apbs/components/skeleton2';
import { requestFilter } from '../../../services/request';
import {
    Plus,
    ChevronDown,
    Calendar,
    Layers,
    FileSpreadsheet,
    Check,
    FolderOpen,
    Sparkles
} from 'lucide-react';

const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
    }).format(number || 0);
};

const ApbsDesa = ({
    apbsKelompok = [],
    tahun_anggaran = []
}) => {
    const [showAddKelompok, setShowAddKelompok] = useState(false);
    const [showAddRincian, setShowAddRincian] = useState(false);
    const [showDropDown, setShowDropDown] = useState(false)
    const tahun = usePecahTahun(tahun_anggaran);
    const [selectedYear, setSelectedTahun] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    let selectedTahun = selectedYear ?? tahun[0]
    return (
        <Deferred data={['apbsKelompok', 'tahun_anggaran']} fallback={<SkeletonApbsDesa />}>
            <Head title='APBS Desa Bonne-Bonne' />
            <div className="space-y-6" onClick={_ => setShowDropDown(false)}>
                <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative">
                    <div className="space-y-1 z-10">
                        <div className="flex items-center gap-2.5">
                            <span className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-semibold">
                                <FileSpreadsheet className="w-5 h-5" />
                            </span>
                            <div>
                                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                                    APBDes & Keuangan Desa
                                </h1>
                                <p className="text-xs text-slate-500 font-medium">
                                    Transparansi alokasi pendapatan, belanja, dan SILPA pembiayaan desa
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 z-10">
                        <div className="relative">
                            <div
                                onClick={e => {
                                    e.stopPropagation()
                                    setShowDropDown(!showDropDown)
                                }}
                                className="relative pl-9 pr-8 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-2xl text-xs sm:text-sm font-bold text-slate-700 transition cursor-pointer appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 select-none flex items-center"
                            >
                                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />

                                <span>{tahun.length > 0 ? (selectedTahun || tahun[0]) : 'Belum Ada Data'}</span>

                                <ChevronDown
                                    className={`w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200 ${showDropDown ? '' : '-rotate-90'
                                        }`}
                                />
                            </div>

                            <AnimatePresence>
                                {showDropDown && (
                                    <motion.div
                                        key={'dropDown'}
                                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                        transition={{ duration: 0.15, ease: "easeOut" }}
                                        className="absolute right-1/2 translate-x-1/2 w-40 bg-white border border-slate-100 rounded-2xl shadow-xl p-1.5 z-50 origin-top-right space-y-0.5"
                                    >
                                        {tahun.length > 0 ? (
                                            tahun.map(v => (
                                                <button
                                                    key={v}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedTahun(v)
                                                        setShowDropDown(false)
                                                        requestFilter(['apbsKelompok', 'tahun_anggaran'],
                                                            v,
                                                            _ => setIsLoading(true),
                                                            _ => setIsLoading(false)
                                                        )
                                                    }}
                                                    className={`w-full flex items-center justify-between px-3 py-2 text-xs sm:text-sm font-bold rounded-xl transition text-left ${selectedTahun == v
                                                        ? 'bg-primary text-white'
                                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                                        }`}
                                                >
                                                    <span>{v}</span>
                                                    {selectedTahun === v && <Check className="w-3.5 h-3.5 text-white" />}
                                                </button>
                                            ))
                                        ) : (
                                            <div className="px-3 py-3 text-center space-y-1">
                                                <p className="text-xs font-semibold text-slate-500">Belum Ada Data</p>
                                                <p className="text-[10px] text-slate-400 leading-tight">
                                                    Silakan tambah kelompok/item terlebih dahulu.
                                                </p>
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <button
                            onClick={_ => setShowAddKelompok(true)}
                            className="px-4 py-2.5 bg-white border border-slate-200/90 hover:bg-slate-50 text-slate-700 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition active:scale-95 shadow-xs"
                        >
                            <Layers className="w-4 h-4 text-primary" />
                            <span>+ Kelompok</span>
                        </button>

                        <button
                            onClick={_ => setShowAddRincian(true)}
                            className="px-4 py-2.5 bg-primary hover:opacity-90 active:scale-95 text-white rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md shadow-primary/20 transition"
                        >
                            <Plus className="w-4 h-4" />
                            <span>+ Rincian Item</span>
                        </button>
                    </div>
                </div>
                {isLoading ? <SkeletonDua /> : apbsKelompok.length === 0 ?
                    (<motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="bg-white rounded-3xl border border-stone-200/80 p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-4 shadow-xs"
                    >
                        <div className="w-16 h-16 rounded-3xl bg-stone-100 text-stone-400 flex items-center justify-center relative">
                            <FolderOpen className="w-8 h-8 text-stone-500" />
                            <Sparkles className="w-4 h-4 text-primary absolute -top-1 -right-1" />
                        </div>

                        <div className="max-w-md space-y-1.5">
                            <h3 className="text-base sm:text-lg font-black text-stone-800 tracking-tight">
                                Belum Ada Anggaran {selectedTahun ? `TA ${selectedTahun}` : ''}
                            </h3>
                            <p className="text-xs text-stone-500 leading-relaxed">
                                Data alokasi pendapatan, belanja, maupun pembiayaan desa untuk tahun ini masih kosong. Silakan mulai dengan membuat kelompok anggaran baru.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                            <button
                                onClick={() => setShowAddKelompok(true)}
                                className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200/70 text-stone-800 rounded-2xl text-xs font-bold flex items-center gap-2 transition active:scale-95 cursor-pointer"
                            >
                                <Layers className="w-4 h-4 text-primary" />
                                <span>+ Buat Kelompok Pertama</span>
                            </button>
                            <button
                                onClick={() => setShowAddRincian(true)}
                                className="px-4 py-2.5 bg-primary hover:opacity-90 text-bg rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm transition active:scale-95 cursor-pointer"
                            >
                                <Plus className="w-4 h-4" />
                                <span>+ Tambah Rincian Item</span>
                            </button>
                        </div>
                    </motion.div>) :
                    (<>
                        <DanaUi apbsKelompok={apbsKelompok} selectedYear={selectedTahun} />
                        <UIKelompok apbsKelompok={apbsKelompok} selectedTahun={selectedTahun} />
                    </>)
                }
                <AnimatePresence>
                    {showAddKelompok && <TemplateForm
                        Components={AddKelompok}
                        setIsOpenForm={setShowAddKelompok}
                        title={'Tambah Kelompok APBDes'}
                        body={'Buat kategori pengelompokan anggaran baru (Pendapatan, Belanja, atau Pembiayaan) untuk tahun anggaran terpilih.'}
                        key={'addKelompok'}
                    />}
                    {showAddRincian && <TemplateForm
                        Components={AddRincian}
                        setIsOpenForm={setShowAddRincian}
                        title={'Tambah Rincian Item APBDes'}
                        body={'Masukkan uraian kegiatan, alokasi nominal anggaran, serta tentukan kelompok induk APBDes yang sesuai.'}
                        key={'addRincian'}
                    />

                    }
                </AnimatePresence>
            </div>
        </Deferred>
    );
};

ApbsDesa.layout = (page) => <AdminLayout children={page} />;
export default ApbsDesa;