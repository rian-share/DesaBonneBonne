import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

// dropdown tahun infografis (APB, SDGs); gaya pembungkus & tombol bisa diatur per halaman
const PilihTahun = ({
    daftarTahun, tahun, setTahun,
    className = 'mb-3 ml-auto mt-4 w-full md:w-1/2',
    kelasTombol = 'bg-primary/50 px-3 py-2 md:py-4',
}) => {
    const [buka, setBuka] = useState(false);
    const ref = useRef(null);

    // tutup saat klik di luar atau menekan Escape
    useEffect(() => {
        if (!buka) return;
        const tutup = (e) => {
            if (e.type === 'keydown' ? e.key === 'Escape' : !ref.current?.contains(e.target)) setBuka(false);
        };
        document.addEventListener('mousedown', tutup);
        document.addEventListener('keydown', tutup);
        return () => {
            document.removeEventListener('mousedown', tutup);
            document.removeEventListener('keydown', tutup);
        };
    }, [buka]);

    return (
        <div ref={ref} className={`relative ${className}`}>
            <button
                type="button"
                onClick={() => setBuka(!buka)}
                aria-haspopup="listbox"
                aria-expanded={buka}
                className={`flex w-full cursor-pointer items-center justify-between rounded-lg text-left text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${kelasTombol}`}
            >
                <span className="text-base">Tahun {tahun}</span>
                <motion.span animate={{ rotate: buka ? 180 : 0 }} transition={{ duration: 0.2 }} className="ml-2" aria-hidden="true">▼</motion.span>
            </button>
            <AnimatePresence>
                {buka && (
                    <motion.ul
                        role="listbox"
                        aria-label="Pilih tahun anggaran"
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className="absolute left-0 right-0 z-30 mt-1 origin-top overflow-hidden rounded-lg bg-primary text-white shadow-lg"
                    >
                        {daftarTahun.map((t) => (
                            <li key={t} role="option" aria-selected={t === tahun}>
                                <button
                                    type="button"
                                    onClick={() => { setTahun(t); setBuka(false); }}
                                    className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left transition-colors hover:bg-white/20 ${t === tahun ? 'bg-white/20 font-semibold' : ''}`}
                                >
                                    Tahun {t}
                                    {t === tahun && <i className="bx bx-check text-lg" aria-hidden="true" />}
                                </button>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    );
};

export default PilihTahun;
