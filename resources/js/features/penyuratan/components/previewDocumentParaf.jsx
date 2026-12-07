import { useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import {
    ZoomIn,
    ZoomOut,
    ChevronLeft,
    ChevronRight,
    FileText,
    Download,
    ExternalLink,
    CheckCircle2,
    PenTool,
    Loader2,
    AlertCircle,
    RotateCcw
} from 'lucide-react';
import { route } from 'ziggy-js';
import { accParaf, ttdKades } from '../services/accDocument';
import { delay } from '../../../utils/time';
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
).toString();
import LoadingSubmit from '../../../components/loadingSubmit';

export default function PreviewDokumenParaf({
    setIsOpenForm,
    value = undefined
}) {
    const [numPages, setNumPages] = useState(null);
    const [pageNumber, setPageNumber] = useState(1);
    const [scale, setScale] = useState(1);
    const [pdfError, setPdfError] = useState(null);
    const pdfUrl = route(value?.url, value?.data);
    const canParaf = (value?.role === 'kasi_pelayanan' || value?.role === 'sekdes') && true;
    const canParafDanTtd = value.role === 'sekdes';
    const canTtdKades = value?.role === 'kades';
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef(null);
    const onDocumentLoadSuccess = ({ numPages: totalPages }) => {
        setNumPages(totalPages);
        setPdfError(null);
    };

    const onDocumentLoadError = (error) => {
        setPdfError('Dokumen PDF gagal dimuat atau file tidak ditemukan.');
    };

    const handleZoomIn = () => setScale((prev) => Math.min(Number((prev + 0.15).toFixed(2)), 2.2));
    const handleZoomOut = () => setScale((prev) => Math.max(Number((prev - 0.15).toFixed(2)), 0.6));
    const handleResetZoom = () => setScale(1);

    const handlePrevPage = () => setPageNumber((prev) => Math.max(prev - 1, 1));
    const handleNextPage = () => setPageNumber((prev) => Math.min(prev + 1, numPages || 1));

    const handleParafDanTtd = () => {
        if (typeof value?.onParafDanTtd === 'function') {
            value.onParafDanTtd(value);
        }
    };
    console.log(value)
    return (
        <div className="flex-1 overflow-hidden flex flex-col bg-bg text-stone-800">
            <div className="px-5 py-3 relative bg-stone-50 border-b border-stone-200/80 flex flex-wrap items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <FileText className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs font-bold text-stone-800 truncate">{value?.nama_surat}</p>
                        <p className="text-[10px] font-mono text-stone-400 truncate">{value?.kode_surat}</p>
                    </div>
                </div>

                {pdfUrl && !pdfError && (
                    <div className="flex items-center gap-1.5 flex-wrap">
                        {numPages > 1 && (
                            <div className="flex items-center gap-1 bg-white border border-stone-200/90 p-1 rounded-xl shadow-2xs">
                                <button
                                    type="button"
                                    onClick={handlePrevPage}
                                    disabled={pageNumber <= 1}
                                    title="Halaman Sebelumnya"
                                    className="p-1 text-stone-600 hover:bg-stone-100 rounded-lg transition disabled:opacity-40 cursor-pointer"
                                >
                                    <ChevronLeft className="w-3.5 h-3.5" />
                                </button>
                                <span className="px-1.5 text-[11px] font-mono font-bold text-stone-700 select-none">
                                    {pageNumber}/{numPages}
                                </span>
                                <button
                                    type="button"
                                    onClick={handleNextPage}
                                    disabled={pageNumber >= numPages}
                                    title="Halaman Berikutnya"
                                    className="p-1 text-stone-600 hover:bg-stone-100 rounded-lg transition disabled:opacity-40 cursor-pointer"
                                >
                                    <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        )}

                        <div className="flex items-center gap-1 bg-white border border-stone-200/90 p-1 rounded-xl shadow-2xs">
                            <button
                                type="button"
                                onClick={handleZoomOut}
                                disabled={scale <= 0.6}
                                title="Perkecil"
                                className="p-1 text-stone-600 hover:bg-stone-100 rounded-lg transition disabled:opacity-40 cursor-pointer"
                            >
                                <ZoomOut className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-1.5 text-[11px] font-mono font-bold text-stone-700 select-none">
                                {Math.round(scale * 100)}%
                            </span>
                            <button
                                type="button"
                                onClick={handleZoomIn}
                                disabled={scale >= 2.2}
                                title="Perbesar"
                                className="p-1 text-stone-600 hover:bg-stone-100 rounded-lg transition disabled:opacity-40 cursor-pointer"
                            >
                                <ZoomIn className="w-3.5 h-3.5" />
                            </button>
                            {scale !== 1 && (
                                <button
                                    type="button"
                                    onClick={handleResetZoom}
                                    title="Reset Zoom"
                                    className="p-1 text-primary hover:bg-primary/10 rounded-lg transition cursor-pointer"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            )}
                        </div>

                        <div className="flex items-center gap-1 bg-white border border-stone-200/90 p-1 rounded-xl shadow-2xs">
                            <a
                                href={pdfUrl}
                                target="_blank"
                                rel="noreferrer"
                                title="Buka di Tab Baru"
                                className="p-1 text-stone-600 hover:bg-stone-100 rounded-lg transition"
                            >
                                <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            <a
                                href={pdfUrl}
                                download
                                title="Unduh PDF"
                                className="p-1 text-primary hover:bg-primary/10 rounded-lg transition"
                            >
                                <Download className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </div>
                )}
            </div>

            <div ref={scrollRef} className={`flex-1 ${loading ? 'overflow-hidden' : 'overflow-auto scrollbar-thin'}  p-5 bg-stone-100/80 grid place-items-center min-h-[300px] relative`}>
                {loading && <LoadingSubmit />}
                {!pdfUrl ? (
                    <div className="text-center space-y-2 py-10">
                        <div className="w-12 h-12 rounded-2xl bg-stone-200/70 text-stone-400 flex items-center justify-center mx-auto">
                            <FileText className="w-6 h-6" />
                        </div>
                        <p className="text-xs font-bold text-stone-600">Dokumen PDF tidak tersedia</p>
                        <p className="text-[11px] text-stone-400">Path atau URL file PDF belum diteruskan.</p>
                    </div>
                ) : pdfError ? (
                    <div className="text-center space-y-2 py-10 max-w-xs">
                        <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                            <AlertCircle className="w-6 h-6" />
                        </div>
                        <p className="text-xs font-bold text-stone-700">Gagal Menampilkan Dokumen</p>
                        <p className="text-[11px] text-stone-500">{pdfError}</p>
                    </div>
                ) : (
                    <Document
                        file={pdfUrl}
                        onLoadSuccess={onDocumentLoadSuccess}
                        onLoadError={onDocumentLoadError}
                        loading={
                            <div className="flex flex-col items-center justify-center gap-2 py-12 text-stone-500">
                                <Loader2 className="w-6 h-6 animate-spin text-primary" />
                                <span className="text-xs font-medium">Memuat draf dokumen...</span>
                            </div>
                        }
                        className="flex flex-col items-center"
                    >
                        <div className="rounded-xl overflow-hidden shadow-md border border-stone-200/90 bg-white">
                            <Page
                                pageNumber={pageNumber}
                                width={520}
                                scale={scale}
                                renderTextLayer={true}
                                renderAnnotationLayer={true}
                            />
                        </div>
                    </Document>
                )}
            </div>

            <div className="p-4 px-6 border-t border-stone-200/80 flex flex-wrap items-center justify-end gap-2.5 shrink-0 bg-bg">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    disabled={loading}
                    className="px-4 py-2.5 rounded-xl bg-stone-200/90 hover:bg-stone-300/80 text-stone-700 text-xs font-bold transition cursor-pointer disabled:opacity-50"
                >
                    Batal
                </button>
                {(canParaf && (value.data.status === 'PARAF')) &&(
                    <button
                        type="button"
                        onClick={
                            e => {
                                scrollRef.current.scroll({
                                    top: 0,
                                    behavior: 'smooth'
                                })
                                accParaf(
                                    value.data.id,
                                    value.user
                                    , v => setLoading(v),
                                    setIsOpenForm
                                )
                            }}
                        disabled={loading || !pdfUrl || !!pdfError}
                        className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer disabled:opacity-50"
                    >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Paraf</span>
                    </button>
                )}

                {(canParafDanTtd && (value.data.status === 'PARAF')) && (
                    <button
                        type="button"
                        onClick={async (e)=> {
                            e.stopPropagation();
                            setIsOpenForm(false);
                            await delay(300);
                            value.handlerTtdDelegasi(value.item);
                        }}
                        disabled={loading || !pdfUrl || !!pdfError}
                        className="px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 active:scale-95 text-bg text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer disabled:opacity-50"
                    >
                        <PenTool className="w-4 h-4" />
                        <span>Paraf &amp; Tanda Tangani</span>
                    </button>
                )}

                {(canTtdKades && (value.data.status === 'TTD')) && (
                    <button
                        type="button"
                        onClick={() => {
                            scrollRef.current.scroll({
                                top: 0,
                                behavior: 'smooth'
                            })
                            ttdKades(value.data.id, v => setLoading(v), setIsOpenForm)
                        }}
                        disabled={loading || !pdfUrl || !!pdfError}
                        className="px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 active:scale-95 text-bg text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer disabled:opacity-50"
                    >
                        <PenTool className="w-4 h-4" />
                        <span>Tanda Tangani Surat</span>
                    </button>
                )}
            </div>
        </div>
    );
}