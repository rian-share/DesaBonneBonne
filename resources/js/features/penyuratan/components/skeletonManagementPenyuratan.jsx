export default function SkeletonManagementPenyuratan({ cardCount = 3 }) {
    return (
        <div
            aria-busy="true"
            aria-label="Memuat data pengajuan surat"
            className="min-h-screen bg-bg text-stone-800 space-y-5 animate-pulse"
        >
            <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 lg:col-span-5 bg-primary/90 rounded-3xl p-6 flex flex-col justify-between shadow-xs">
                    <div className="space-y-3">
                        <div className="h-6 w-44 rounded-full bg-bg/20" />
                        <div className="space-y-2 pt-1">
                            <div className="h-7 w-4/5 rounded-xl bg-bg/25" />
                            <div className="h-7 w-3/5 rounded-xl bg-bg/20" />
                        </div>
                        <div className="space-y-1.5 pt-1">
                            <div className="h-3 w-full rounded-md bg-bg/15" />
                            <div className="h-3 w-5/6 rounded-md bg-bg/15" />
                        </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-bg/15 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        <div className="sm:col-span-7 h-9 rounded-xl bg-bg/85" />
                        <div className="sm:col-span-5 h-9 rounded-xl bg-bg/20 border border-bg/20" />
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                    {Array.from({ length: 6 }).map((_, idx) => {
                        const isHighlightTile = idx === 2; // Tile Antrean Paraf
                        return (
                            <div
                                key={idx}
                                className={`p-4 rounded-3xl border flex flex-col justify-between ${
                                    isHighlightTile
                                        ? 'bg-primary/5 border-primary/25'
                                        : 'bg-white/80 border-stone-200/80'
                                }`}
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <div
                                        className={`h-3 w-20 rounded-md ${
                                            isHighlightTile ? 'bg-primary/25' : 'bg-stone-200'
                                        }`}
                                    />
                                    <div
                                        className={`w-5 h-5 rounded-lg ${
                                            isHighlightTile ? 'bg-primary/20' : 'bg-primary/10'
                                        }`}
                                    />
                                </div>

                                <div className="mt-4 space-y-2">
                                    <div
                                        className={`h-8 w-12 rounded-xl ${
                                            isHighlightTile ? 'bg-primary/30' : 'bg-stone-200/90'
                                        }`}
                                    />
                                    <div
                                        className={`h-2.5 w-24 rounded-md ${
                                            isHighlightTile ? 'bg-primary/20' : 'bg-stone-100'
                                        }`}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="grid grid-cols-12 gap-5 items-start">
                <div className="col-span-12 xl:col-span-7 space-y-4">
                    <div className="flex items-center justify-between px-1">
                        <div className="h-3.5 w-40 rounded-md bg-stone-200/80" />
                        <div className="h-3 w-48 rounded-md bg-stone-200/60 hidden sm:block" />
                    </div>

                    <div className="space-y-3.5">
                        {Array.from({ length: cardCount }).map((_, idx) => {
                            const isFirstCard = idx === 0;
                            const showParafActionSkeleton = idx === 1;

                            return (
                                <div
                                    key={idx}
                                    className={`p-5 rounded-3xl border space-y-4 ${
                                        isFirstCard
                                            ? 'bg-white border-primary/40 shadow-sm ring-2 ring-primary/10'
                                            : 'bg-white/80 border-stone-200/80'
                                    }`}
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div className="space-y-2 flex-1 min-w-[200px]">
                                            <div className="flex items-center gap-2">
                                                <div className="h-5 w-14 rounded-lg bg-primary/25" />
                                                <div className="h-4 w-32 rounded-md bg-stone-200" />
                                                <div className="h-4 w-20 rounded-md bg-stone-100" />
                                            </div>
                                            <div className="h-5 w-3/5 rounded-lg bg-stone-200/90" />
                                        </div>

                                        <div className="h-6 w-36 rounded-full bg-primary/15 border border-primary/20 shrink-0" />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                        <div className="p-3 rounded-2xl bg-bg/90 border border-stone-200/70 space-y-2">
                                            <div className="h-2.5 w-28 rounded bg-primary/20" />
                                            <div className="h-3.5 w-40 rounded bg-stone-200" />
                                            <div className="h-3 w-32 rounded bg-stone-100" />
                                        </div>

                                        <div className="p-3 rounded-2xl bg-bg/90 border border-stone-200/70 space-y-2">
                                            <div className="h-2.5 w-28 rounded bg-primary/20" />
                                            <div className="h-3.5 w-36 rounded bg-stone-200" />
                                            <div className="h-3 w-44 rounded bg-stone-100" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-1.5">
                                        {Array.from({ length: 4 }).map((__, stepIdx) => (
                                            <div key={stepIdx} className="space-y-1.5">
                                                <div
                                                    className={`h-1.5 rounded-full ${
                                                        stepIdx <= 1 ? 'bg-primary/30' : 'bg-stone-200'
                                                    }`}
                                                />
                                                <div className="h-2.5 w-12 rounded bg-stone-200/70" />
                                            </div>
                                        ))}
                                    </div>

                                    {showParafActionSkeleton && (
                                        <div className="p-3.5 rounded-2xl bg-primary/5 border border-primary/20 space-y-3">
                                            <div className="flex items-center justify-between gap-2">
                                                <div className="h-3.5 w-44 rounded bg-primary/25" />
                                                <div className="h-4 w-24 rounded-full bg-primary/20" />
                                            </div>
                                            <div className="space-y-1.5">
                                                <div className="h-2.5 w-full rounded bg-stone-200/80" />
                                                <div className="h-2.5 w-4/5 rounded bg-stone-200/80" />
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                <div className="h-9 rounded-xl bg-white border border-primary/25" />
                                                <div className="h-9 rounded-xl bg-primary/30" />
                                            </div>
                                        </div>
                                    )}

                                    <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
                                        <div className="h-3.5 w-36 rounded bg-primary/20" />
                                        <div className="h-8 w-40 rounded-xl bg-primary/25" />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="col-span-12 xl:col-span-5 xl:sticky xl:top-6">
                    <div className="bg-white border border-stone-200/90 rounded-3xl p-5 sm:p-6 space-y-5 shadow-xs">
                        <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-4">
                            <div className="space-y-2 flex-1">
                                <div className="h-2.5 w-32 rounded bg-primary/25" />
                                <div className="h-5 w-3/4 rounded-lg bg-stone-200" />
                                <div className="h-3 w-40 rounded bg-stone-100" />
                            </div>
                            <div className="h-6 w-24 rounded-full bg-primary/15 shrink-0" />
                        </div>

                        <div className="p-4 rounded-2xl bg-bg border border-stone-200/70 space-y-3">
                            <div className="h-3 w-44 rounded bg-stone-200" />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div className="h-4 w-full rounded bg-stone-200/80" />
                                <div className="h-4 w-4/5 rounded bg-stone-200/80" />
                            </div>
                        </div>

                        <div className="space-y-2.5">
                            <div className="h-3 w-40 rounded bg-stone-200" />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {Array.from({ length: 4 }).map((_, idx) => (
                                    <div
                                        key={idx}
                                        className="p-2.5 rounded-xl bg-bg border border-stone-200/70 space-y-1.5"
                                    >
                                        <div className="h-2.5 w-20 rounded bg-stone-200" />
                                        <div className="h-3.5 w-32 rounded bg-stone-300/70" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2.5">
                            <div className="flex items-center justify-between">
                                <div className="h-3 w-44 rounded bg-stone-200" />
                                <div className="h-3 w-14 rounded bg-primary/25" />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {Array.from({ length: 2 }).map((_, idx) => (
                                    <div
                                        key={idx}
                                        className="p-2.5 rounded-2xl bg-bg border border-stone-200/80 flex items-center gap-2.5"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-primary/15 shrink-0" />
                                        <div className="space-y-1.5 flex-1">
                                            <div className="h-3 w-24 rounded bg-stone-200" />
                                            <div className="h-2.5 w-16 rounded bg-stone-100" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="pt-2 border-t border-stone-100 space-y-2.5">
                            <div className="h-3 w-36 rounded bg-primary/25" />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div className="h-10 rounded-xl bg-bg border border-primary/25" />
                                <div className="h-10 rounded-xl bg-primary/30" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}