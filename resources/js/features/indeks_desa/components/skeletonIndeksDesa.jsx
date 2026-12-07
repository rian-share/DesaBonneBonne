const Blok = ({ className = '' }) => <div className={`bg-slate-200 rounded-lg ${className}`} />;

const Kartu = ({ className = '', children }) => (
    <div className={`bg-white rounded-3xl border border-slate-200/80 shadow-xs p-5 sm:p-6 ${className}`}>{children}</div>
);

const SkeletonIndeksDesa = () => (
    <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Memuat data Indeks Desa">
        <Kartu className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-center gap-2.5">
                <Blok className="w-10 h-10 rounded-2xl" />
                <div className="space-y-1.5">
                    <Blok className="h-6 w-40" />
                    <Blok className="h-3.5 w-72" />
                </div>
            </div>
            <div className="flex gap-2.5">
                <Blok className="h-10 w-28 rounded-2xl" />
                <Blok className="h-10 w-10 rounded-2xl" />
                <Blok className="h-10 w-10 rounded-2xl" />
                <Blok className="h-10 w-40 rounded-2xl" />
            </div>
        </Kartu>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
                <Kartu key={i} className="min-h-40 space-y-4">
                    <Blok className="h-4 w-28" />
                    <Blok className="h-8 w-36" />
                    <Blok className="h-2 w-full rounded-full" />
                </Kartu>
            ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
            <Kartu className="xl:col-span-3 space-y-4">
                <Blok className="h-5 w-48" />
                <Blok className="h-72 w-full rounded-2xl" />
            </Kartu>
            <Kartu className="xl:col-span-2 space-y-4">
                <Blok className="h-5 w-40" />
                <Blok className="h-72 w-full rounded-full" />
            </Kartu>
        </div>

        <Kartu className="space-y-4">
            <Blok className="h-5 w-52" />
            {[1, 2, 3, 4, 5, 6].map(i => <Blok key={i} className="h-4 w-full" />)}
        </Kartu>
    </div>
);

export default SkeletonIndeksDesa;
