import { Loader2, SearchX } from 'lucide-react';
const LoadingSearch = ({
    title = 'Mencari Data',
    subTitle = 'Mohon Bersabar Pencarian Data Sedang Dilakukan!',
    colSpan = 7, }) => {
    return (
        <tr>
            <td colSpan={colSpan} className="py-16 px-4 text-center">
                <div className="flex flex-col items-center justify-center max-w-sm mx-auto space-y-3">
                    <>
                        <div className="relative flex items-center justify-center">
                            <div className="absolute w-12 h-12 bg-primary/15 rounded-2xl animate-ping" />
                            <div className="relative p-3.5 bg-blue-50 text-primary rounded-2xl ring-8 ring-blue-50/50">
                                <Loader2 className="w-6 h-6 animate-spin" />
                            </div>
                        </div>

                        <div className="space-y-1 pt-2">
                            <p className="font-semibold text-slate-800 text-sm">
                                {title}
                            </p>
                            <p className="text-xs text-slate-400">
                                {subTitle}
                            </p>
                        </div>
                    </>
                </div>
            </td>
        </tr>
    );
}
export default LoadingSearch;