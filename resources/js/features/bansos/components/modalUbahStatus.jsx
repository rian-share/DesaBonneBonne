import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Check, 
    UserCheck, 
    ThumbsDown, 
    Clock, 
    X 
} from 'lucide-react';

export default function ModalUbahStatus({
    isOpen,
    onClose,
    currentStatus,
    onChangeStatus,
    loading = false
}) {
    const statusOptions = [
        {
            value: 'Usulan',
            label: 'Kembalikan ke Usulan',
            icon: Clock,
            colorClass: 'text-amber-700 bg-amber-50 hover:bg-amber-100 border-amber-200/60'
        },
        {
            value: 'Layak',
            label: 'Setujui Layak',
            icon: Check,
            colorClass: 'text-blue-700 bg-blue-50 hover:bg-blue-100 border-blue-200/60'
        },
        {
            value: 'Terdaftar',
            label: 'Tetapkan Terdaftar',
            icon: UserCheck,
            colorClass: 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border-emerald-200/60'
        },
        {
            value: 'DiTolak',
            label: 'Tolak Usulan',
            icon: ThumbsDown,
            colorClass: 'text-rose-700 bg-rose-50 hover:bg-rose-100 border-rose-200/60'
        }
    ];

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {/* Overlay transparan tipis agar bisa close saat klik di luar */}
            <div 
                className="fixed inset-0 z-40 bg-transparent" 
                onClick={onClose} 
            />

            {/* Content Popover */}
            <motion.div
                key="modal-ubah-status"
                initial={false}
                exit={{ opacity: 0, scale: 0.95, y: -5 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-1.5 w-52 bg-white border border-slate-200 rounded-xl shadow-xl p-2 z-50 text-left"
            >
                {/* Header ringkas */}
                <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-slate-100 px-1">
                    <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                        Ubah Penetapan
                    </span>
                    <button 
                        type="button" 
                        onClick={onClose}
                        className="p-0.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </div>

                {/* List Pilihan Status */}
                <div className="space-y-1">
                    {statusOptions.map((opt) => {
                        const Icon = opt.icon;
                        const isActive = currentStatus === opt.value;

                        return (
                            <button
                                key={opt.value}
                                disabled={isActive || loading}
                                onClick={() => {
                                    onChangeStatus(opt.value);
                                    onClose();
                                }}
                                className={`w-full px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-all border ${
                                    isActive
                                        ? 'bg-slate-100 text-slate-400 border-slate-200/80 cursor-not-allowed opacity-60'
                                        : `${opt.colorClass} cursor-pointer`
                                }`}
                            >
                                <div className="flex items-center gap-2">
                                    <Icon className="w-3.5 h-3.5 shrink-0" />
                                    <span>{opt.label}</span>
                                </div>
                                {isActive && (
                                    <span className="text-[9px] font-semibold bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded">
                                        Aktif
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}