import { Upload, X } from "lucide-react"
const ProgresUpload = ({progress, cancel}) => {
    return (
        <div className="w-full bg-stone-50 border border-stone-200/90 rounded-2xl p-3 space-y-2 shadow-xs transition-all">
            <div className="flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Upload className="w-3.5 h-3.5 animate-bounce" />
                    </div>
                    <div className="truncate">
                        <p className="font-bold text-stone-800 truncate text-xs">
                            Mengunggah File...
                        </p>
                        <p className="text-[10px] font-mono font-bold text-primary">
                            {progress.percentage}% Selesai
                        </p>
                    </div>
                </div>

                {cancel && (
                    <button
                        type="button"
                        onClick={cancel}
                        title="Batalkan Unggahan"
                        className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-200/70 rounded-xl transition cursor-pointer shrink-0"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>

            <div className="w-full bg-stone-200/80 h-2 rounded-full overflow-hidden relative">
                <div
                    className="bg-primary h-full rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${progress.percentage}%` }}
                />
            </div>
        </div>
    )
}
export default ProgresUpload;