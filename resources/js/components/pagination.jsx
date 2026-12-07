import { Link } from "@inertiajs/react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, MoreHorizontal } from 'lucide-react';
// from/to dari paginator Laravel; only & preserveState opsional agar pindah halaman tidak memuat ulang semua props/tab
const Pagination = ({ Links, total, from, to, only, preserveState = false }) => {
    return (
        <div className="flex flex-col sm:flex-row md:justify-end items-center justify-between gap-4 md:gap-2 px-4 py-3 bg-white border border-slate-200/80 rounded-xl shadow-xs">
            <div className="text-xs text-slate-500 font-medium">
                Menampilkan <span className="font-semibold text-slate-900">{from ?? 1}</span> - <span className="font-semibold text-slate-900">{to ?? (total <= 10 ? total : '10')}</span> dari <span className="font-semibold text-slate-900">{total}</span> data
            </div>
            <div className="flex items-center gap-1">
                {Links.map((link, index) => {
                    if (index === 0) {
                        return (
                            <Link
                                key={index}
                                href={link.url ?? '#'}
                                className={`p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg ${link.url ? '' : 'cursor-not-allowed opacity-40'} transition`}
                                preserveScroll={true}
                                only={only}
                                preserveState={preserveState}
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </Link>
                        )
                    } else if (index === Links.length - 1) {
                        return (<Link
                            key={index}
                            href={link.url ?? '#'}
                            className={`p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg ${link.url ? '' : 'cursor-not-allowed opacity-40'} transition`}
                            preserveScroll={true}
                                only={only}
                                preserveState={preserveState}
                        >
                            <ChevronRight className="w-4 h-4" />
                        </Link>)
                    } else {
                        return (<Link
                            key={index}
                            href={link.url ?? '#'}
                            preserveScroll={true}
                                only={only}
                                preserveState={preserveState}
                            className={`min-w-[36px] h-9 px-3 text-xs font-semibold text-white bg-primary justify-center flex items-center rounded-lg shadow-xs transition ${link.active ? 'cursor-not-allowed' : ''}`}>
                            {link?.label}
                        </Link>
                        )
                    }
                })}
            </div>
        </div>
    );
}
export default Pagination;