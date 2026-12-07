const Blok = ({ className = '' }) => <div className={`bg-slate-200 rounded-lg ${className}`} />;

const Kartu = ({ className = '', children }) => (
    <div className={`bg-white rounded-3xl border border-slate-200/80 shadow-xs p-5 sm:p-6 ${className}`}>{children}</div>
);

// kerangka halaman admin SDGs Desa (header, 4 kartu ringkasan, daftar 18 tujuan)
const SkeletonSdgsDesa = () => (
    <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Memuat data SDGs Desa">
        <Kartu className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-center gap-2.5">
                <Blok className="w-10 h-10 rounded-2xl" />
                <div className="space-y-1.5">
                    <Blok className="h-6 w-40" />
                    <Blok className="h-3.5 w-72 max-w-full" />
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
            {[1, 2, 3, 4].map((i) => (
                <Kartu key={i} className="min-h-40 space-y-4">
                    <Blok className="h-4 w-28" />
                    <Blok className="h-8 w-36" />
                    <Blok className="h-2 w-full rounded-full" />
                </Kartu>
            ))}
        </div>

        <Kartu className="space-y-4">
            <Blok className="h-5 w-48" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-4">
                {Array.from({ length: 18 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <Blok className="w-11 h-11 rounded-xl shrink-0" />
                        <div className="flex-1 space-y-2">
                            <div className="flex justify-between gap-3"><Blok className="h-4 w-2/3" /><Blok className="h-4 w-12" /></div>
                            <Blok className="h-2 w-full rounded-full" />
                        </div>
                    </div>
                ))}
            </div>
        </Kartu>
    </div>
);

export default SkeletonSdgsDesa;
