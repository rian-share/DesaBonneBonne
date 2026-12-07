// Kerangka pemuatan halaman daftar & detail berita. Tata letak meniru daftarBerita.jsx / detailBerita.jsx
// agar halaman tidak bergeser saat data susulan (Inertia::defer grup 'berita') masuk.

const Garis = ({ className = '' }) => <div className={`rounded-md bg-slate-200 ${className}`} />;

const KartuBerita = ({ tinggiGambar = 'h-48', cuplikan = true }) => (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5">
        <div className={`relative ${tinggiGambar} bg-slate-200`}>
            <div className="absolute left-3 top-3 h-6 w-24 rounded-full bg-white/70" />
        </div>
        <div className="space-y-2 p-4">
            <Garis className="h-3 w-28" />
            <Garis className="h-5 w-full" />
            <Garis className="h-5 w-2/3" />
            {cuplikan && (
                <>
                    <Garis className="mt-1 h-3.5 w-full" />
                    <Garis className="h-3.5 w-5/6" />
                </>
            )}
            <div className="flex justify-between pt-3">
                <Garis className="h-3 w-24" />
                <Garis className="h-3 w-10" />
            </div>
        </div>
    </div>
);

export const SkeletonKategoriBerita = () => (
    <div aria-hidden="true" className="flex animate-pulse gap-2 overflow-hidden">
        {['w-16', 'w-28', 'w-24', 'w-32', 'w-24'].map((w, i) => (
            <div key={i} className={`h-9 shrink-0 rounded-full ${i === 0 ? 'bg-primary/30' : 'bg-white ring-1 ring-black/5'} ${w}`} />
        ))}
    </div>
);

export const SkeletonDaftarBerita = () => (
    <div aria-busy="true" aria-label="Memuat daftar berita" className="mt-6 grid animate-pulse grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => <KartuBerita key={i} />)}
    </div>
);

export const SkeletonDetailBerita = () => (
    <div aria-busy="true" aria-label="Memuat berita" className="animate-pulse">
        <div className="mt-5 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5">
            <div className="aspect-[16/9] w-full bg-slate-200 md:aspect-[21/9]" />
            <div className="p-5 sm:p-8">
                <div className="h-6 w-28 rounded-full bg-primary/15" />
                <div className="mt-3 h-8 w-full rounded-md bg-primary/20 sm:h-9 lg:h-10" />
                <div className="mt-2 h-8 w-1/2 rounded-md bg-primary/20 sm:h-9 lg:h-10" />
                <div className="mt-3 flex flex-wrap gap-5">
                    <Garis className="h-4 w-32" />
                    <Garis className="h-4 w-36" />
                    <Garis className="h-4 w-28" />
                </div>
                <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                    {['w-full', 'w-full', 'w-11/12', 'w-3/4', 'w-full', 'w-10/12', 'w-2/3'].map((w, i) => <Garis key={i} className={`h-4 ${w}`} />)}
                </div>
            </div>
        </div>

        <div className="mt-10">
            <div className="h-7 w-44 rounded-md bg-primary/20 sm:h-8" />
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => <KartuBerita key={i} tinggiGambar="h-40" cuplikan={false} />)}
            </div>
        </div>
    </div>
);
