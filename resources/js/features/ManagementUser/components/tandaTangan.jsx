import { useRef, useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import { route as link } from 'ziggy-js';
import {
    RotateCcw,
    CheckCircle2,
    PenTool
} from 'lucide-react';
import SignatureCanvas from 'react-signature-canvas';
import Alert from '../../../utils/alertRequest';
import LoadingSubmit from '../../../components/loadingSubmit';
import Toast from '../../../components/toas';
export default function TandaTangan({
    value,
    setIsOpenForm
}) {
    const sigCanvasRef = useRef(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showToas, setShowToas] = useState(
        { show: false, message: '', type: 'error' }
    )
    useEffect(
        _ => {
            if (value.warning) {
                setShowToas({
                    show: true,
                    message: value.warning,
                    type: 'warning'
                })
            }
        }, []
    )
    function getTrimmedCanvas(canvas) {
        const ctx = canvas.getContext('2d');
        const { width, height } = canvas;
        const { data } = ctx.getImageData(0, 0, width, height);

        let top = height, bottom = 0, left = width, right = 0;
        let hasPixel = false;

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const alpha = data[(y * width + x) * 4 + 3];
                if (alpha > 0) {
                    hasPixel = true;
                    if (y < top) top = y;
                    if (y > bottom) bottom = y;
                    if (x < left) left = x;
                    if (x > right) right = x;
                }
            }
        }

        if (!hasPixel) return canvas;

        const trimmedWidth = right - left + 1;
        const trimmedHeight = bottom - top + 1;
        const trimmed = document.createElement('canvas');
        trimmed.width = trimmedWidth;
        trimmed.height = trimmedHeight;

        trimmed
            .getContext('2d')
            .putImageData(ctx.getImageData(left, top, trimmedWidth, trimmedHeight), 0, 0);

        return trimmed;
    }
    return (
        <>
            <div className="p-6 space-y-3 bg-bg relative">
                {isLoading && <LoadingSubmit />}
                <Toast {...showToas} onClose={_ => setShowToas({ show: false, message: '', type: '' })} />
                <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-stone-500 font-semibold text-[11px]">
                        <PenTool className="w-3.5 h-3.5 text-primary" /> Area Goresan TTD
                    </span>

                    <button
                        type="button"
                        onClick={_ => sigCanvasRef.current.clear()}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100/80 active:scale-95 rounded-lg border border-rose-200/60 transition cursor-pointer"
                    >
                        <RotateCcw className="w-3 h-3" /> Bersihkan
                    </button>
                </div>

                <div className="relative w-full h-56 bg-white border-2 border-dashed border-stone-300 rounded-2xl overflow-hidden flex items-center justify-center group focus-within:border-primary transition">

                    <div className="absolute inset-x-8 bottom-8 border-b border-dashed border-stone-300/80 pointer-events-none flex justify-between items-end pb-1">
                        <span className="text-[10px] text-stone-400 font-mono select-none">Tanda Tangan Di Sini</span>
                        <span className="text-[10px] text-stone-300 font-mono select-none">X</span>
                    </div>

                    <SignatureCanvas
                        ref={sigCanvasRef}
                        penColor="black"
                        canvasProps={{
                            className: 'w-full border-2 h-full cursor-crosshair relative z-10'
                        }}
                    />

                </div>
            </div>

            <form
                onSubmit={e => {
                    e.preventDefault();
                    const canvas = sigCanvasRef.current;
                    if (canvas.isEmpty()) return Alert.alertError('Anda Belum Membuat Tanda Tangan Silahkan Buat Terlebih Dahulu');
                    const base64 = getTrimmedCanvas(canvas.getCanvas()).toDataURL('image/png');
                    router.put(
                        link('admin.update.tandatangan.user'),
                        {
                            id: value?.id,
                            tanda_tangan: base64
                        },
                        {
                            onBefore: _ => setIsLoading(true),
                            onSuccess: page => {
                                const { status, message } = page.props.flash;
                                if (status) {
                                    Alert.alertSuccess(message);
                                    setIsOpenForm(false);
                                } else {
                                    Alert.alertError(message);
                                }
                            },
                            onFinish: _ => setIsLoading(false),
                            only: ['users', 'flash', 'user']
                        }
                    )
                }}
                className="p-4 px-6 border-t border-stone-100 bg-stone-50/50 flex items-center justify-end gap-2 shrink-0">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    className="px-4 py-2.5 text-xs font-bold text-stone-600 bg-stone-200/80 hover:bg-stone-300/80 rounded-xl transition cursor-pointer"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-bold text-white bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-md shadow-primary/20 transition flex items-center gap-1.5 cursor-pointer"
                >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Simpan Tanda Tangan</span>
                </button>
            </form>
        </>
    );
}