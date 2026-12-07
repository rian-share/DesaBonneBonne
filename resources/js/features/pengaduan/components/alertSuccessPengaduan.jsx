import { motion } from 'framer-motion';
import { CheckCircle2, Info, Ticket } from 'lucide-react';
import CopyButton from '../../../components/copyButton';
import { badgeStatus } from './cardPengaduan';

export default function AlertSuccessPengaduan({ setIsOpenForm, value }) {
    return (
        <div className="flex-1 min-h-0 flex flex-col bg-bg text-stone-800">
            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin p-6 space-y-5">
                <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="flex flex-col items-center text-center pt-2 space-y-3"
                >
                    <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 shadow-xs">
                        <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
                    </div>
                    <div className="space-y-1 max-w-md">
                        <h4 className="text-base sm:text-lg font-extrabold text-stone-800 tracking-tight">
                            {value.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
                            Pengaduan Anda sudah diterima dan akan ditinjau oleh petugas pemerintah desa.
                        </p>
                    </div>
                </motion.div>

                <div className="p-4 bg-stone-50 shadow-md shadow-primary/20 rounded-2xl space-y-2">
                    <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                        Nomor Tiket Pengaduan
                    </span>
                    <div className="flex items-center justify-between gap-3 p-3 bg-white border border-stone-200/90 rounded-xl shadow-2xs">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                <Ticket className="w-4 h-4" />
                            </div>
                            <span className="font-mono text-sm sm:text-base font-extrabold text-stone-800 tracking-wide truncate select-all">
                                {value.nomor_tiket}
                            </span>
                        </div>
                        <CopyButton text={value.nomor_tiket} title="Salin Nomor Tiket" />
                    </div>
                </div>

                <div className="p-3.5 bg-white shadow-md shadow-primary/20 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="min-w-0">
                        <p className="text-[10px] font-bold text-stone-400 uppercase">Kategori</p>
                        <p className="font-bold text-stone-700 mt-0.5 break-words">{value.kategori}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-stone-400 uppercase">Status</p>
                        <span className={`inline-block mt-0.5 px-2.5 py-0.5 rounded-lg text-[11px] font-bold ${badgeStatus(value.status)}`}>
                            {value.status}
                        </span>
                    </div>
                    <div className="sm:col-span-2 min-w-0">
                        <p className="text-[10px] font-bold text-stone-400 uppercase">Judul</p>
                        <p className="font-bold text-stone-700 mt-0.5 break-words">{value.judul}</p>
                    </div>
                </div>

                <div className="p-3.5 bg-primary/5 shadow-md shadow-primary/20 rounded-2xl flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p className="text-xs text-stone-600 leading-relaxed">
                        Harap simpan atau salin <span className="font-bold text-stone-800">Nomor Tiket</span> di atas sebagai bukti dan rujukan saat menanyakan perkembangan pengaduan Anda.
                    </p>
                </div>
            </div>

            <div className="p-4 px-6 border-t border-stone-200/80 flex items-center justify-end gap-2 shrink-0 bg-bg">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    className="px-5 py-2.5 text-xs font-bold text-bg bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition cursor-pointer"
                >
                    Selesai &amp; Tutup
                </button>
            </div>
        </div>
    );
}
