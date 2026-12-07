import { motion } from 'framer-motion';
import { Gauge, Plus, Sparkles } from 'lucide-react';

// dipakai juga oleh halaman admin SDGs Desa lewat props Ikon/judul/deskripsi
const KosongIndeks = ({
    onTambah, masterKosong,
    Ikon = Gauge,
    judul = 'Belum Ada Data Indeks Desa',
    deskripsi = 'Masukkan hasil Indeks Desa dari laporan resmi Kemendes PDTT untuk menampilkan grafik dan rincian skor.',
}) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="bg-white rounded-3xl border border-stone-200/80 p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-4 shadow-xs"
    >
        <div className="w-16 h-16 rounded-3xl bg-stone-100 flex items-center justify-center relative">
            <Ikon className="w-8 h-8 text-stone-500" />
            <Sparkles className="w-4 h-4 text-primary absolute -top-1 -right-1" />
        </div>
        <div className="max-w-md space-y-1.5">
            <h3 className="text-base sm:text-lg font-black text-stone-800 tracking-tight">
                {masterKosong ? 'Data Master Indeks Desa Belum Tersedia' : judul}
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed">
                {masterKosong
                    ? 'Daftar dimensi, sub-dimensi, dan status belum diisi. Hubungi pengembang untuk menjalankan seeder Indeks Desa.'
                    : deskripsi}
            </p>
        </div>
        {!masterKosong && (
            <button
                type="button"
                onClick={onTambah}
                className="px-4 py-2.5 bg-primary hover:opacity-90 text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm transition active:scale-95 cursor-pointer"
            >
                <Plus className="w-4 h-4" />
                Input Data Pertama
            </button>
        )}
    </motion.div>
);

export default KosongIndeks;
