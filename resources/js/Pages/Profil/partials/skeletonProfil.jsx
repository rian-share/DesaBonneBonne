// Kerangka pemuatan halaman Profil Desa. Tata letak meniru bagian aslinya di profil.jsx
// agar halaman tidak bergeser saat data susulan (Inertia::defer grup 'profil') masuk.

const Garis = ({ className = '' }) => <div className={`rounded-md bg-slate-200 ${className}`} />;

const Kerangka = ({ label, className = '', children }) => (
    <div aria-busy="true" aria-label={`Memuat ${label}`} className={`mt-6 animate-pulse ${className}`}>
        {children}
    </div>
);

export const SkeletonVisiMisi = () => (
    <Kerangka label="visi dan misi" className="grid gap-5 lg:grid-cols-5">
        <div className="space-y-3 rounded-3xl bg-primary/25 p-6 sm:p-8 lg:col-span-2">
            <div className="h-6 w-16 rounded-full bg-white/50" />
            <div className="space-y-2.5 pt-3">
                {['w-full', 'w-full', 'w-11/12', 'w-3/4'].map((w, i) => <div key={i} className={`h-5 rounded-md bg-white/40 ${w}`} />)}
            </div>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5 sm:p-8 lg:col-span-3">
            <div className="h-6 w-16 rounded-full bg-primary/15" />
            <div className="mt-5 space-y-4">
                {['w-full', 'w-11/12', 'w-full', 'w-5/6', 'w-10/12'].map((w, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <div className="h-8 w-8 shrink-0 rounded-full bg-primary/15" />
                        <Garis className={`h-4 ${w}`} />
                    </div>
                ))}
            </div>
        </div>
    </Kerangka>
);

export const SkeletonBagan = () => (
    <Kerangka label="bagan desa">
        <div className="h-11 w-full rounded-full bg-white p-1 shadow-md ring-1 ring-black/5 sm:w-72">
            <div className="h-full w-1/2 rounded-full bg-primary/30" />
        </div>
        <div className="mt-4 rounded-3xl bg-white p-3 shadow-lg ring-1 ring-black/5 sm:p-5">
            <Garis className="mx-auto mb-3 h-5 w-72 max-w-full" />
            <div className="aspect-[16/9] w-full rounded-2xl bg-slate-200" />
        </div>
    </Kerangka>
);

export const SkeletonPetaLokasi = () => (
    <Kerangka label="peta lokasi desa" className="grid gap-5 lg:grid-cols-5">
        <div className="min-h-80 rounded-3xl bg-slate-200 lg:col-span-3" />
        <div className="flex flex-col gap-5 lg:col-span-2">
            <div className="grid grid-cols-2 gap-4">
                {Array.from({ length: 2 }).map((_, i) => (
                    <div key={i} className="space-y-2 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-black/5 sm:p-5">
                        <div className="h-10 w-10 rounded-xl bg-primary/15" />
                        <Garis className="mt-3 h-3 w-24" />
                        <Garis className="h-7 w-28" />
                    </div>
                ))}
            </div>
            <div className="flex-1 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-black/5 sm:p-5">
                <Garis className="h-5 w-36" />
                <div className="mt-4 grid grid-cols-3 grid-rows-3 gap-2">
                    <div className="col-start-2 row-start-2 grid place-items-center">
                        <div className="h-14 w-14 rounded-full bg-primary/25" />
                    </div>
                    {['col-start-2 row-start-1', 'col-start-1 row-start-2', 'col-start-3 row-start-2', 'col-start-2 row-start-3'].map((posisi) => (
                        <div key={posisi} className={`${posisi} flex h-14 flex-col items-center justify-center gap-1.5 rounded-xl bg-bg`}>
                            <Garis className="h-3 w-12 bg-primary/20" />
                            <Garis className="h-3 w-16" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </Kerangka>
);
