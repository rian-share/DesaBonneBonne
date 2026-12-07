import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    ZoomIn,
    ZoomOut,
    RotateCw,
    RotateCcw,
    Maximize2,
    Download,
    Image as ImageIcon
} from 'lucide-react';
export default function PreviewGambar({
    setIsOpenForm,
    value = undefined
}) {
    const [zoom, setZoom] = useState(1);
    const [rotation, setRotation] = useState(0);
    const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 3));
    const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.5));
    const handleRotateRight = () => setRotation((prev) => (prev + 90) % 360);
    const handleRotateLeft = () => setRotation((prev) => (prev - 90 + 360) % 360);
    const handleReset = () => {
        setZoom(1);
        setRotation(0);
    };
    return (
        <div className="flex-1 overflow-hidden flex flex-col bg-bg text-stone-800">
            <div className="px-6 py-3 bg-stone-50 border-b border-stone-200/80 flex flex-wrap items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <ImageIcon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs font-bold text-stone-800 truncate">{`Lampiran# ${value?.doc?.id}`}</p>
                    </div>
                </div>

                    <div className="flex items-center gap-1 bg-white border border-stone-200/90 p-1 rounded-xl shadow-2xs">
                        <button
                            type="button"
                            onClick={handleZoomOut}
                            disabled={zoom <= 0.5}
                            title="Perkecil"
                            className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-lg transition disabled:opacity-40 cursor-pointer"
                        >
                            <ZoomOut className="w-3.5 h-3.5" />
                        </button>

                        <span className="px-2 text-[11px] font-mono font-bold text-stone-700 select-none">
                            {Math.round(zoom * 100)}%
                        </span>

                        <button
                            type="button"
                            onClick={handleZoomIn}
                            disabled={zoom >= 3}
                            title="Perbesar"
                            className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-lg transition disabled:opacity-40 cursor-pointer"
                        >
                            <ZoomIn className="w-3.5 h-3.5" />
                        </button>

                        <div className="w-px h-4 bg-stone-200 mx-0.5" />

                        <button
                            type="button"
                            onClick={handleRotateLeft}
                            title="Putar Kiri 90°"
                            className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-lg transition cursor-pointer"
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                        </button>

                        <button
                            type="button"
                            onClick={handleRotateRight}
                            title="Putar Kanan 90°"
                            className="p-1.5 text-stone-600 hover:bg-stone-100 rounded-lg transition cursor-pointer"
                        >
                            <RotateCw className="w-3.5 h-3.5" />
                        </button>

                        <button
                            type="button"
                            onClick={handleReset}
                            title="Reset Tampilan"
                            className="p-1.5 text-primary hover:bg-primary/10 rounded-lg transition cursor-pointer"
                        >
                            <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                    </div>
            </div>

            <div className="flex-1 relative overflow-hidden flex bg-stone-100/80 min-h-[280px]">
                <div className="flex-1 overflow-auto scrollbar-thin p-6 grid place-items-center">
                    {!value?.doc?.url ? (
                        <div className="text-center space-y-2 py-8">
                            <div className="w-12 h-12 rounded-2xl bg-stone-200/70 text-stone-400 flex items-center justify-center mx-auto">
                                <ImageIcon className="w-6 h-6" />
                            </div>
                            <p className="text-xs font-bold text-stone-600">Gambar tidak tersedia</p>
                            <p className="text-[11px] text-stone-400">Path atau URL gambar kosong.</p>
                        </div>
                    ) : (
                        <motion.img
                            key={`${value?.doc?.url}`}
                            src={`/storage/${value?.doc?.url}`}
                            alt={`Lampiran# ${value?.doc?.id}`}
                            style={{
                                height: `${zoom * 46}vh`,
                                maxWidth: 'none',
                            }}
                            initial={{ opacity: 0 }}
                            animate={{
                                opacity: 1,
                                rotate: rotation,
                            }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="w-auto overlfo-hidd object-contain rounded-2xl shadow-md border border-stone-200/80 bg-white select-none transition-[height] duration-200"
                        />
                    )}
                </div>
            </div>

            <div className="p-4 px-6 border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-2 shrink-0 bg-bg">
                <div className="flex items-center gap-2">

                    <a
                        href={value?.doc?.url}
                        download
                        className="px-3.5 py-2 text-xs font-bold text-primary bg-primary/10 hover:bg-primary/20 rounded-xl transition flex items-center gap-1.5"
                    >
                        <Download className="w-3.5 h-3.5" />
                        <span>Unduh</span>
                    </a>
                </div>

                <button
                    type="button"
                    onClick={() => setIsOpenForm(null)}
                    className="px-5 py-2.5 text-xs font-bold text-bg bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition cursor-pointer"
                >
                    Tutup Pratinjau
                </button>
            </div>
        </div>
    );
}