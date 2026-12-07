import { useState, useMemo } from 'react';
import { usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    FileText,
    FolderOpen
} from 'lucide-react';
import AddPermintaanSurat from './addPermintaanSurat';

const parseJsonArray = (raw) => {
    if (Array.isArray(raw)) return raw;
    if (typeof raw === 'string') {
        try {
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }
    return [];
};

export default function PilihSurat({
    setIsOpenForm,
    value = undefined
}) {
    const { daftar_surat } = usePage().props;
    const [selectedSurat, setSelectedSurat] = useState(null);
    const [optionSuratActive, setOptionSuratActive] = useState(null);
    console.log(daftar_surat)
    return (
        <>
            {!selectedSurat ?
                <div className="flex-1 overflow-hidden flex flex-col bg-bg text-stone-800">
                    <div className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-3 relative">
                        <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                            Pilih Jenis Surat yang Akan Diajukan
                        </p>

                        {daftar_surat.length === 0 ? (
                            <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl text-center space-y-1.5">
                                <FolderOpen className="w-6 h-6 text-stone-400 mx-auto" />
                                <p className="text-xs font-bold text-stone-700">Belum ada layanan surat tersedia</p>
                                <p className="text-[11px] text-stone-400">
                                    Daftar jenis surat yang aktif akan tampil di sini.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-2.5">
                                {daftar_surat.map((item) => {
                                    return (
                                        <motion.button
                                            key={item.id}
                                            type="button"
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.15, delay: 0.03 }}
                                            onClick={() => {
                                                setSelectedSurat(true)
                                                setOptionSuratActive(item)
                                            }}
                                            className="w-full p-3.5 bg-stone-50 hover:bg-white border border-stone-200 hover:border-primary/50 rounded-2xl transition flex items-center justify-between gap-3 text-left group cursor-pointer active:scale-[0.99] shadow-2xs"
                                        >
                                            <div className="flex items-center gap-3.5 min-w-0">
                                                <div className="w-10 h-10 rounded-xl bg-primary/10 group-hover:bg-primary text-primary group-hover:text-bg flex items-center justify-center shrink-0 transition">
                                                    <FileText className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    {item.nama_surat}
                                                </div>
                                            </div>
                                        </motion.button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className="p-4 px-6 border-t border-stone-200/80 flex items-center justify-end gap-2 shrink-0 bg-bg">
                        <button
                            type="button"
                            onClick={() => setIsOpenForm(false)}
                            className="px-4 py-2.5 text-xs font-bold text-stone-600 bg-stone-200 hover:bg-stone-300/80 rounded-xl transition cursor-pointer"
                        >
                            Batal
                        </button>
                    </div>
                </div>
                : <AddPermintaanSurat
                    setIsOpenForm={setIsOpenForm}
                    jenisSuratOptions={optionSuratActive}
                />
            }
        </>
    );
}