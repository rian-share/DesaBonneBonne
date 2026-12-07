// Kerangka pemuatan halaman PPID. Tata letak meniru ppid.jsx agar halaman tidak bergeser
// saat data susulan (Inertia::defer grup 'ppid') masuk.

const Garis = ({ className = '' }) => <div className={`rounded-md bg-slate-200 ${className}`} />;

const KartuSamping = ({ baris = 3 }) => (
    <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-6">
        <Garis className="h-5 w-40 bg-primary/20" />
        <div className="mt-4 space-y-3">
            {Array.from({ length: baris }).map((_, i) => (
                <div key={i} className="flex gap-3">
                    <div className="h-9 w-9 shrink-0 rounded-xl bg-primary/10" />
                    <div className="flex-1 space-y-1.5">
                        <Garis className="h-3.5 w-full" />
                        <Garis className="h-3 w-1/2" />
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const SkeletonPpid = () => (
    <div aria-busy="true" aria-label="Memuat informasi publik" className="animate-pulse">
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className={`flex items-center gap-4 rounded-2xl p-4 sm:flex-col sm:items-start sm:p-5 ${i === 0 ? 'bg-primary/30' : 'bg-white shadow-lg ring-1 ring-black/5'}`}>
                    <div className="h-12 w-12 shrink-0 rounded-xl bg-primary/15" />
                    <div className="flex-1 space-y-2 sm:w-full">
                        <Garis className="h-5 w-40" />
                        <Garis className="h-3.5 w-full" />
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
                <div className="h-11 w-full rounded-full bg-white shadow-sm ring-1 ring-black/5" />
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="rounded-2xl bg-white p-5 shadow-lg ring-1 ring-black/5">
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex-1 space-y-2">
                                <Garis className="h-5 w-2/3" />
                                <Garis className="h-3.5 w-1/2" />
                            </div>
                            <div className="h-6 w-20 rounded-full bg-primary/10" />
                        </div>
                        {i === 0 && (
                            <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                                {Array.from({ length: 2 }).map((_, j) => (
                                    <div key={j} className="flex items-center gap-3 rounded-xl bg-bg p-3">
                                        <div className="h-10 w-10 shrink-0 rounded-lg bg-slate-200" />
                                        <div className="flex-1 space-y-1.5">
                                            <Garis className="h-4 w-3/4" />
                                            <Garis className="h-3 w-1/2" />
                                        </div>
                                        <div className="hidden h-9 w-40 rounded-full bg-primary/20 sm:block" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <div className="space-y-6">
                <KartuSamping baris={4} />
                <KartuSamping baris={3} />
                <div className="h-44 rounded-3xl bg-primary/25" />
            </div>
        </div>
    </div>
);
export default SkeletonPpid;
