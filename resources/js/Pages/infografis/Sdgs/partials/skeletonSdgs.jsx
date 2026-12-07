// Kerangka pemuatan infografis SDGs Desa; tata letak meniru sdgs.jsx (hero, ringkasan, tren, 18 kartu)
const Garis = ({ className = '' }) => <div className={`rounded-md bg-slate-200 ${className}`} />;

const SkeletonSdgs = () => (
    <div aria-busy="true" aria-label="Memuat data SDGs Desa" className="animate-pulse">
        <div className="mt-6 grid items-center gap-8 rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-8 lg:grid-cols-[1fr_auto] lg:p-10">
            <div>
                <div className="h-6 w-48 rounded-full bg-primary/15" />
                <Garis className="mt-3 h-10 w-80 max-w-full bg-primary/20" />
                <div className="mt-3 space-y-2"><Garis className="h-4 w-full" /><Garis className="h-4 w-11/12" /><Garis className="h-4 w-2/3" /></div>
                <div className="mt-6 space-y-3 rounded-2xl bg-primary/30 p-5 sm:p-6">
                    <div className="h-3 w-36 rounded bg-white/40" />
                    <div className="h-12 w-48 rounded-lg bg-white/40" />
                    <div className="h-2.5 w-full rounded-full bg-white/30" />
                    <div className="h-5 w-56 rounded-full bg-white/30" />
                </div>
            </div>
            <div className="hidden h-72 w-80 rounded-3xl bg-slate-100 lg:block" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-md ring-1 ring-black/5">
                    <div className="h-12 w-12 shrink-0 rounded-xl bg-slate-200" />
                    <div className="flex-1 space-y-2"><Garis className="h-3 w-24" /><Garis className="h-5 w-32" /></div>
                </div>
            ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-2"><Garis className="h-8 w-80 max-w-full bg-primary/20" /><Garis className="h-4 w-72 max-w-full" /></div>
        <div className="mt-5 h-[300px] rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5">
            <div className="flex h-full items-end justify-around gap-8 border-b border-l border-slate-100 px-6">
                {[55, 62, 70].map((h, i) => <div key={i} className="w-16 rounded-t-md bg-primary/20" style={{ height: `${h}%` }} />)}
            </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2"><Garis className="h-8 w-64 bg-primary/20" /><Garis className="h-4 w-80 max-w-full" /></div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 18 }).map((_, i) => (
                <div key={i} className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-black/5">
                    <div className="flex items-start gap-3.5">
                        <div className="h-16 w-16 shrink-0 rounded-xl bg-slate-200 sm:h-[72px] sm:w-[72px]" />
                        <div className="flex-1 space-y-2"><Garis className="h-3 w-16" /><Garis className="h-4 w-full" /><Garis className="h-4 w-2/3" /></div>
                    </div>
                    <Garis className="mt-4 h-8 w-28" />
                    <div className="mt-2 h-2 rounded-full bg-slate-100" />
                </div>
            ))}
        </div>
    </div>
);
export default SkeletonSdgs;
