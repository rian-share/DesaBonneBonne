// pola bento harus sama dengan BENTO_SPAN di kelolaGaleri.jsx
const BENTO_SPAN = {
    0: 'sm:col-span-2 sm:row-span-2',
    4: 'sm:col-span-2',
};

export default function SkeletonKelolaGaleri({ cardCount = 7 }) {
    return (
        <div
            aria-busy="true"
            aria-label="Memuat data galeri"
            className="space-y-4 animate-pulse"
        >
            {/* Bento: ringkasan */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-primary/90 rounded-3xl shadow-2xs p-5 flex flex-col justify-between gap-4">
                    <div className="w-9 h-9 rounded-2xl bg-bg/15" />
                    <div className="space-y-2">
                        <div className="h-7 w-10 rounded-lg bg-bg/25" />
                        <div className="h-3 w-20 rounded-md bg-bg/20" />
                    </div>
                </div>

                {Array.from({ length: 3 }).map((_, idx) => (
                    <div key={idx} className="bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-5 flex flex-col justify-between gap-4">
                        <div className="flex items-start justify-between">
                            <div className="w-9 h-9 rounded-2xl bg-primary/10" />
                            {idx < 2 && <div className="h-3 w-8 rounded-md bg-stone-100" />}
                        </div>
                        <div className="space-y-2">
                            <div className="h-7 w-10 rounded-lg bg-stone-200" />
                            <div className="h-3 w-16 rounded-md bg-stone-100" />
                            {idx < 2 && <div className="h-1.5 w-full rounded-full bg-stone-100" />}
                        </div>
                    </div>
                ))}
            </div>

            {/* Toolbar */}
            <div className="bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
                    <div className="h-9 flex-1 max-w-sm rounded-xl bg-stone-100 border border-stone-200/80" />
                    <div className="flex gap-1 p-1 bg-stone-100 rounded-xl w-fit">
                        <div className="h-7 w-14 rounded-lg bg-white shadow-2xs" />
                        <div className="h-7 w-12 rounded-lg bg-stone-200/60" />
                        <div className="h-7 w-12 rounded-lg bg-stone-200/60" />
                    </div>
                </div>
                <div className="h-10 w-36 rounded-xl bg-primary/80" />
            </div>

            {/* Bento: grid media */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[200px] sm:grid-flow-row-dense gap-4">
                {Array.from({ length: cardCount }).map((_, idx) => (
                    <div
                        key={idx}
                        className={`relative rounded-3xl overflow-hidden border border-stone-200/80 shadow-2xs bg-stone-200/70 ${BENTO_SPAN[idx] ?? ''}`}
                    >
                        <div className="absolute top-3 left-3 flex items-center gap-1.5">
                            <div className="h-5 w-16 rounded-lg bg-white/80" />
                            <div className="h-5 w-10 rounded-lg bg-stone-300/80" />
                        </div>
                        <div className="absolute inset-x-0 bottom-0 p-4 space-y-1.5 bg-gradient-to-t from-stone-300/80 to-transparent">
                            <div className="h-4 w-2/3 rounded-lg bg-white/80" />
                            <div className="h-3 w-5/6 rounded-md bg-white/60" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
