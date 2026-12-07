// Kerangka pemuatan infografis penduduk. Tata letak meniru penduduk.jsx agar halaman tidak bergeser
// saat data susulan (Inertia::defer grup 'penduduk') masuk.

const Garis = ({ className = '' }) => <div className={`rounded-md bg-slate-200 ${className}`} />;

const Judul = () => (
    <div className="flex flex-col items-center gap-2">
        <Garis className="h-7 w-64 max-w-full bg-primary/20 sm:h-8" />
        <Garis className="h-4 w-80 max-w-full" />
    </div>
);

const KartuBagian = ({ className = '', children }) => (
    <div className={`mt-10 ${className}`}>
        <Judul />
        <div className="mt-5 rounded-3xl bg-white p-4 shadow-lg ring-1 ring-black/5 sm:p-6">{children}</div>
    </div>
);

const Batang = () => (
    <div className="space-y-4">
        {['w-11/12', 'w-3/4', 'w-1/3', 'w-1/5'].map((w, i) => (
            <div key={i} className="space-y-1.5">
                <div className="flex justify-between"><Garis className="h-3.5 w-28" /><Garis className="h-3.5 w-20" /></div>
                <div className="h-2.5 rounded-full bg-slate-100"><div className={`h-full rounded-full bg-primary/25 ${w}`} /></div>
            </div>
        ))}
    </div>
);

const SkeletonPenduduk = () => (
    <div aria-busy="true" aria-label="Memuat statistik penduduk" className="animate-pulse">
        <div className="mt-10">
            <Judul />
            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className={`space-y-2 rounded-2xl p-4 sm:p-5 ${i === 0 ? 'bg-primary/30' : 'bg-white shadow-lg ring-1 ring-black/5'}`}>
                        <div className="h-10 w-10 rounded-xl bg-primary/15" />
                        <Garis className="mt-3 h-3 w-24" />
                        <Garis className="h-8 w-20" />
                    </div>
                ))}
            </div>
        </div>

        <KartuBagian>
            <div className="flex h-[520px] flex-col justify-center gap-2 px-2">
                {Array.from({ length: 18 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-1">
                        <div className="flex flex-1 justify-end"><div className="h-4 rounded bg-primary/20" style={{ width: `${20 + ((i * 37) % 70)}%` }} /></div>
                        <div className="flex flex-1"><div className="h-4 rounded bg-primary/10" style={{ width: `${20 + ((i * 53) % 70)}%` }} /></div>
                    </div>
                ))}
            </div>
        </KartuBagian>

        <div className="grid gap-x-6 lg:grid-cols-2">
            <KartuBagian>
                <div className="grid items-center gap-6 sm:grid-cols-2">
                    <div className="mx-auto h-60 w-60 rounded-full border-[28px] border-slate-200" />
                    <div className="space-y-2.5">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-10 rounded-xl bg-bg" />)}</div>
                </div>
            </KartuBagian>
            <KartuBagian>
                <div className="h-28 rounded-2xl bg-primary/25" />
                <div className="mt-4 grid grid-cols-2 gap-3"><div className="h-20 rounded-2xl bg-bg" /><div className="h-20 rounded-2xl bg-bg" /></div>
                <div className="mt-4 h-12 rounded-2xl border border-dashed border-slate-200" />
            </KartuBagian>
        </div>

        <KartuBagian>
            <div className="grid gap-6 lg:grid-cols-5">
                <div className="grid grid-cols-2 gap-3 lg:col-span-3 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => <div key={i} className={`h-32 rounded-2xl ${i === 0 ? 'bg-primary/25' : 'bg-bg'}`} />)}
                </div>
                <div className="space-y-2 lg:col-span-2">
                    <div className="h-10 rounded-t-2xl bg-primary/25" />
                    {Array.from({ length: 7 }).map((_, i) => <Garis key={i} className="h-8" />)}
                </div>
            </div>
        </KartuBagian>

        <div className="grid gap-x-6 lg:grid-cols-2">
            <KartuBagian><Batang /></KartuBagian>
            <KartuBagian><Batang /></KartuBagian>
        </div>
    </div>
);
export default SkeletonPenduduk;
