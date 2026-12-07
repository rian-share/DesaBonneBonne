import { Loader2 } from 'lucide-react';

// Versi non-tabel dari loadingSearch.jsx, untuk daftar berbentuk kartu/grid
const LoadingSearchCard = ({
    title = 'Mencari Data',
    subTitle = 'Mohon Bersabar Pencarian Data Sedang Dilakukan!',
}) => (
    <div role="status" className="bg-white rounded-3xl border border-stone-200/80 shadow-2xs py-16 px-4 text-center">
        <div className="flex flex-col items-center justify-center max-w-sm mx-auto space-y-3">
            <div className="relative flex items-center justify-center">
                <div className="absolute w-12 h-12 bg-primary/15 rounded-2xl animate-ping" />
                <div className="relative p-3.5 bg-primary/10 text-primary rounded-2xl ring-8 ring-primary/5">
                    <Loader2 className="w-6 h-6 animate-spin" />
                </div>
            </div>
            <div className="space-y-1 pt-2">
                <p className="font-semibold text-stone-800 text-sm">{title}</p>
                <p className="text-xs text-stone-400">{subTitle}</p>
            </div>
        </div>
    </div>
);
export default LoadingSearchCard;
