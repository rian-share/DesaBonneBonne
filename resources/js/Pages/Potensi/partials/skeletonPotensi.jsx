// Kerangka pemuatan halaman daftar & detail potensi. Tata letak meniru daftarPotensi.jsx / detailPotensi.jsx
// agar halaman tidak bergeser saat data susulan (Inertia::defer grup 'potensi') masuk.

const Garis = ({ className = '' }) => <div className={`rounded-md bg-slate-200 ${className}`} />;

// kartu daftar potensi (dipakai juga untuk "Potensi Lainnya" dengan gambar lebih pendek)
const KartuPotensi = ({ tinggiGambar = 'h-48' }) => (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5">
        <div className={`relative ${tinggiGambar} bg-slate-200`}>
            <div className="absolute right-0 top-0 h-6 w-20 rounded-bl-xl bg-primary/30" />
        </div>
        <div className="space-y-2 p-4">
            <Garis className="h-5 w-2/3" />
            <Garis className="h-3.5 w-full" />
            <Garis className="h-3.5 w-5/6" />
            <div className="flex justify-between pt-3">
                <Garis className="h-3 w-20" />
                <Garis className="h-3 w-24 bg-primary/20" />
            </div>
        </div>
    </div>
);

export const SkeletonDaftarPotensi = () => (
    <div aria-busy="true" aria-label="Memuat daftar potensi desa" className="mt-8 grid animate-pulse grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => <KartuPotensi key={i} />)}
    </div>
);

export const SkeletonDetailPotensi = () => (
    <div aria-busy="true" aria-label="Memuat potensi desa" className="animate-pulse">
        <div className="mt-5 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5">
            <div className="aspect-[16/9] w-full bg-slate-200 md:aspect-[21/9]" />
            <div className="p-5 sm:p-8">
                <div className="h-6 w-24 rounded-full bg-primary/15" />
                <div className="mt-3 h-8 w-2/3 rounded-md bg-primary/20 sm:h-9 lg:h-10" />
                <div className="mt-3 flex flex-wrap gap-5">
                    <Garis className="h-4 w-32" />
                    <Garis className="h-4 w-36" />
                    <Garis className="h-4 w-28" />
                </div>
                <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                    <Garis className="h-6 w-56" />
                    {['w-full', 'w-full', 'w-11/12', 'w-3/4'].map((w, i) => <Garis key={i} className={`h-4 ${w}`} />)}
                    <Garis className="mt-4 h-6 w-48" />
                    {['w-full', 'w-10/12', 'w-2/3'].map((w, i) => <Garis key={i} className={`h-4 ${w}`} />)}
                </div>
            </div>
        </div>

        <div className="mt-10">
            <div className="h-7 w-48 rounded-md bg-primary/20 sm:h-8" />
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => <KartuPotensi key={i} tinggiGambar="h-40" />)}
            </div>
        </div>
    </div>
);
