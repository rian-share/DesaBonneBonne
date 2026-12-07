import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Check, ChevronDown, Gauge, Pencil, Plus, Trash2 } from 'lucide-react';

// dipakai juga oleh halaman admin SDGs Desa lewat props Ikon/judul/deskripsi
const HeaderIndeks = ({
    daftarTahun, tahunAktif, setTahun, onTambah, onEdit, onHapus, bisaTambah,
    Ikon = Gauge,
    judul = 'Indeks Desa',
    deskripsi = 'Status kemajuan & kemandirian desa berdasarkan Permendesa PDTT No. 9 Tahun 2024',
}) => {
    const [buka, setBuka] = useState(false);
    const adaData = daftarTahun.length > 0;

    return (
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Ikon className="w-5 h-5" />
                </span>
                <div>
                    <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">{judul}</h1>
                    <p className="text-xs text-slate-500 font-medium">{deskripsi}</p>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
                {adaData && (
                    <div className="relative">
                        <button
                            type="button"
                            aria-haspopup="listbox"
                            aria-expanded={buka}
                            onClick={() => setBuka(!buka)}
                            className="relative pl-9 pr-8 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-2xl text-xs sm:text-sm font-bold text-slate-700 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
                        >
                            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            Tahun {tahunAktif}
                            <ChevronDown className={`w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 transition-transform duration-200 ${buka ? '' : '-rotate-90'}`} />
                        </button>

                        <AnimatePresence>
                            {buka && (
                                <>
                                    {/* lapisan transparan: klik di luar menutup dropdown */}
                                    <div className="fixed inset-0 z-40" onClick={() => setBuka(false)} />
                                    <motion.ul
                                        role="listbox"
                                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                        transition={{ duration: 0.15, ease: 'easeOut' }}
                                        className="absolute left-0 mt-1.5 w-40 max-h-64 overflow-y-auto scrollbar-thin bg-white border border-slate-100 rounded-2xl shadow-xl p-1.5 z-50 space-y-0.5"
                                    >
                                        {[...daftarTahun].reverse().map(t => (
                                            <li key={t}>
                                                <button
                                                    type="button"
                                                    role="option"
                                                    aria-selected={t === tahunAktif}
                                                    onClick={() => {
                                                        setTahun(t);
                                                        setBuka(false);
                                                    }}
                                                    className={`w-full flex items-center justify-between px-3 py-2 text-xs sm:text-sm font-bold rounded-xl transition text-left cursor-pointer ${t === tahunAktif
                                                        ? 'bg-primary text-white'
                                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                                        }`}
                                                >
                                                    {t}
                                                    {t === tahunAktif && <Check className="w-3.5 h-3.5" />}
                                                </button>
                                            </li>
                                        ))}
                                    </motion.ul>
                                </>
                            )}
                        </AnimatePresence>
                    </div>
                )}

                {adaData && (
                    <>
                        <button
                            type="button"
                            onClick={onEdit}
                            title={`Edit data tahun ${tahunAktif}`}
                            aria-label={`Edit data tahun ${tahunAktif}`}
                            className="p-2.5 bg-white border border-slate-200/90 hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-2xl transition active:scale-95 cursor-pointer"
                        >
                            <Pencil className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={onHapus}
                            title={`Hapus data tahun ${tahunAktif}`}
                            aria-label={`Hapus data tahun ${tahunAktif}`}
                            className="p-2.5 bg-white border border-slate-200/90 hover:bg-rose-50 text-slate-500 hover:text-rose-700 rounded-2xl transition active:scale-95 cursor-pointer"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </>
                )}

                <button
                    type="button"
                    onClick={onTambah}
                    disabled={!bisaTambah}
                    className="px-4 py-2.5 bg-primary hover:opacity-90 active:scale-95 text-white rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md shadow-primary/20 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Plus className="w-4 h-4" />
                    Input Data Tahun
                </button>
            </div>
        </div>
    );
};

export default HeaderIndeks;
