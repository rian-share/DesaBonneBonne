export default function SkeletonManagementPengaduan({ cardCount = 3 }) {
    return (
        <div aria-busy="true" aria-label="Memuat data pengaduan" className="min-h-screen bg-bg space-y-5 animate-pulse">
            <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 lg:col-span-5 bg-primary/90 rounded-3xl p-6 space-y-3">
                    <div className="h-6 w-44 rounded-full bg-bg/20" />
                    <div className="h-7 w-4/5 rounded-xl bg-bg/25" />
                    <div className="h-3 w-full rounded-md bg-bg/15" />
                    <div className="pt-4 mt-2 border-t border-bg/15 grid grid-cols-12 gap-2.5">
                        <div className="col-span-7 h-9 rounded-xl bg-bg/85" />
                        <div className="col-span-5 h-9 rounded-xl bg-bg/20" />
                    </div>
                </div>
                <div className="col-span-12 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="p-4 rounded-3xl border bg-white/80 border-stone-200/80 space-y-4">
                            <div className="h-3 w-20 rounded-md bg-stone-200" />
                            <div className="h-8 w-12 rounded-lg bg-stone-200" />
                        </div>
                    ))}
                </div>
            </div>
            <div className="grid grid-cols-12 gap-5">
                <div className="col-span-12 xl:col-span-7 space-y-3">
                    {Array.from({ length: cardCount }).map((_, i) => (
                        <div key={i} className="p-4 rounded-3xl border bg-white/80 border-stone-200/80 space-y-3">
                            <div className="h-3 w-40 rounded-md bg-stone-200" />
                            <div className="h-4 w-3/4 rounded-md bg-stone-200" />
                            <div className="h-3 w-full rounded-md bg-stone-100" />
                        </div>
                    ))}
                </div>
                <div className="col-span-12 xl:col-span-5 h-96 rounded-3xl border bg-white/80 border-stone-200/80" />
            </div>
        </div>
    );
}
