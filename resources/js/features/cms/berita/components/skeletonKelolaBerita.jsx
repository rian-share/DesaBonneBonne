export default function SkeletonKelolaBerita({ cardCount = 6 }) {
    return (
        <div
            aria-busy="true"
            aria-label="Memuat data artikel"
            className="space-y-4 animate-pulse"
        >
            {/* Bento: ringkasan */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Sorotan artikel terpopuler */}
                <div className="col-span-2 lg:row-span-2 bg-white rounded-3xl border border-stone-200/80 shadow-2xs overflow-hidden flex flex-col">
                    <div className="h-40 sm:h-48 bg-stone-200/70" />
                    <div className="p-5 space-y-2.5 flex-1 flex flex-col">
                        <div className="h-3 w-32 rounded-md bg-primary/20" />
                        <div className="space-y-2">
                            <div className="h-4 w-11/12 rounded-lg bg-stone-200" />
                            <div className="h-4 w-3/5 rounded-lg bg-stone-200" />
                        </div>
                        <div className="space-y-1.5">
                            <div className="h-3 w-full rounded-md bg-stone-100" />
                            <div className="h-3 w-4/5 rounded-md bg-stone-100" />
                        </div>
                        <div className="mt-auto pt-2 flex items-center gap-3">
                            <div className="h-3 w-20 rounded-md bg-stone-200/80" />
                            <div className="h-3 w-24 rounded-md bg-stone-200/80" />
                        </div>
                    </div>
                </div>

                {Array.from({ length: 3 }).map((_, idx) => (
                    <div key={idx} className="bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-5 flex flex-col justify-between gap-4">
                        <div className="flex items-start justify-between">
                            <div className="w-9 h-9 rounded-2xl bg-primary/10" />
                            {idx > 0 && <div className="h-3 w-8 rounded-md bg-stone-100" />}
                        </div>
                        <div className="space-y-2">
                            <div className="h-7 w-12 rounded-lg bg-stone-200" />
                            <div className="h-3 w-20 rounded-md bg-stone-100" />
                            {idx > 0 && <div className="h-1.5 w-full rounded-full bg-stone-100" />}
                        </div>
                    </div>
                ))}

                {/* Total dilihat */}
                <div className="bg-primary/90 rounded-3xl shadow-2xs p-5 flex flex-col justify-between gap-4">
                    <div className="w-9 h-9 rounded-2xl bg-bg/15" />
                    <div className="space-y-2">
                        <div className="h-7 w-16 rounded-lg bg-bg/25" />
                        <div className="h-3 w-20 rounded-md bg-bg/20" />
                    </div>
                </div>
            </div>

            {/* Toolbar */}
            <div className="bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
                    <div className="h-9 flex-1 max-w-sm rounded-xl bg-stone-100 border border-stone-200/80" />
                    <div className="flex gap-1 p-1 bg-stone-100 rounded-xl w-fit">
                        <div className="h-7 w-14 rounded-lg bg-white shadow-2xs" />
                        <div className="h-7 w-14 rounded-lg bg-stone-200/60" />
                        <div className="h-7 w-12 rounded-lg bg-stone-200/60" />
                    </div>
                </div>
                <div className="h-10 w-40 rounded-xl bg-primary/80" />
            </div>

            {/* Bento: daftar artikel */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {Array.from({ length: cardCount }).map((_, idx) => (
                    <div key={idx} className={`bg-white rounded-3xl border border-stone-200/80 shadow-2xs overflow-hidden flex flex-col ${idx === 0 ? 'md:col-span-2 md:flex-row' : ''}`}>
                        <div className={`bg-stone-200/70 ${idx === 0 ? 'h-48 md:h-auto md:min-h-64 md:w-1/2 shrink-0' : 'h-36'}`} />
                        <div className="p-4 space-y-3 flex-1 flex flex-col">
                            <div className="flex items-center justify-between gap-2">
                                <div className="h-5 w-20 rounded-lg bg-stone-100" />
                                <div className="h-5 w-16 rounded-full bg-stone-100" />
                            </div>
                            <div className="space-y-1.5">
                                <div className="h-4 w-11/12 rounded-lg bg-stone-200" />
                                <div className="h-4 w-2/3 rounded-lg bg-stone-200" />
                                <div className="h-3 w-1/2 rounded-md bg-stone-100" />
                            </div>
                            <div className="space-y-1.5">
                                <div className="h-3 w-full rounded-md bg-stone-100" />
                                <div className="h-3 w-5/6 rounded-md bg-stone-100" />
                            </div>
                            <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                                <div className="space-y-1.5">
                                    <div className="h-3 w-24 rounded-md bg-stone-200/80" />
                                    <div className="h-3 w-32 rounded-md bg-stone-100" />
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-8 h-8 rounded-xl bg-stone-100" />
                                    <div className="w-8 h-8 rounded-xl bg-rose-50" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
