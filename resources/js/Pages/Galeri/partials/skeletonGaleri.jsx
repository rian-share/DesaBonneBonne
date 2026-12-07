// Kerangka pemuatan halaman galeri. Tata letak meniru galeri.jsx agar halaman tidak bergeser
// saat data susulan (Inertia::defer grup 'galeri') masuk.

export const SkeletonKategoriGaleri = () => (
    <div aria-hidden="true" className="flex animate-pulse gap-2 overflow-hidden">
        {['w-32', 'w-24', 'w-28', 'w-20', 'w-32', 'w-24'].map((w, i) => (
            <div key={i} className={`h-9 shrink-0 rounded-full ${i === 0 ? 'bg-primary/30' : 'bg-white ring-1 ring-black/5'} ${w}`} />
        ))}
    </div>
);

export const SkeletonDaftarGaleri = () => (
    <div aria-busy="true" aria-label="Memuat galeri" className="mt-6 grid animate-pulse grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded-2xl bg-slate-200">
                <div className="absolute inset-x-3 bottom-3 space-y-1.5">
                    <div className="h-2.5 w-16 rounded bg-white/60" />
                    <div className="h-3.5 w-3/4 rounded bg-white/70" />
                </div>
            </div>
        ))}
    </div>
);
