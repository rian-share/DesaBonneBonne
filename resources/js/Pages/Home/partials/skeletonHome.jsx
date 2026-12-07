// Kerangka pemuatan per bagian beranda. Ukuran & tata letak meniru bagian aslinya
// agar halaman tidak bergeser saat data susulan (Inertia::defer grup 'beranda') masuk.

const Garis = ({ className = '' }) => <div className={`rounded-md bg-slate-200 ${className}`} />;

const Kerangka = ({ label, className = '', children }) => (
    <section aria-busy="true" aria-label={`Memuat ${label}`} className={`animate-pulse ${className}`}>
        {children}
    </section>
);

// judul + subjudul bagian; rata tengah di HP, rata kiri di layar besar (sama dengan bagian aslinya)
const Judul = ({ tengah = false }) => (
    <div className={`flex flex-col items-center gap-2 ${tengah ? '' : 'sm:items-start'}`}>
        <Garis className="h-8 w-56 bg-primary/20 sm:h-9 lg:h-10" />
        <Garis className="h-4 w-72 max-w-full sm:h-5 sm:w-96" />
    </div>
);

export const SkeletonSambutan = () => (
    <Kerangka label="sambutan kepala desa" className="py-8 md:py-12">
        <div className="grid gap-8 md:grid-cols-[minmax(0,320px)_1fr] md:items-center md:gap-12">
            <div className="mx-auto h-52 w-52 rounded-full bg-primary/15 sm:h-64 sm:w-64 md:mx-0 md:h-72 md:w-72" />
            <div className="flex flex-col items-center gap-3 md:items-start">
                <Garis className="h-8 w-64 bg-primary/20 sm:h-9 lg:h-10" />
                <Garis className="h-6 w-48" />
                <Garis className="h-4 w-40" />
                <div className="mt-3 w-full space-y-2.5">
                    {['w-full', 'w-full', 'w-11/12', 'w-full', 'w-4/5', 'w-2/3'].map((w, i) => <Garis key={i} className={`h-4 ${w}`} />)}
                </div>
            </div>
        </div>
    </Kerangka>
);

export const SkeletonOrganisasi = () => (
    <Kerangka label="struktur organisasi" className="py-8 md:py-12">
        <Judul tengah />
        <div className="mt-6 flex gap-5 overflow-hidden md:flex-wrap md:justify-center md:gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="w-[70%] shrink-0 overflow-hidden rounded-2xl bg-primary/20 md:w-[calc((100%-4.5rem)/4)]">
                    <div className="aspect-[4/5] w-full bg-primary/10" />
                    <div className="flex flex-col items-center gap-2 p-4">
                        <div className="h-5 w-32 rounded-md bg-primary/25" />
                        <div className="h-4 w-24 rounded-md bg-primary/15" />
                    </div>
                </div>
            ))}
        </div>
    </Kerangka>
);

export const SkeletonAdministrasi = () => (
    <Kerangka label="administrasi penduduk" className="py-8 md:py-12">
        <Judul />
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 rounded-2xl bg-primary/20 p-4 lg:flex-col lg:p-6">
                    <div className="h-12 w-12 shrink-0 rounded-full bg-primary/20 lg:h-14 lg:w-14" />
                    <div className="flex flex-col gap-2 lg:items-center">
                        <div className="h-6 w-14 rounded-md bg-primary/25" />
                        <div className="h-4 w-20 rounded-md bg-primary/15" />
                    </div>
                </div>
            ))}
        </div>
    </Kerangka>
);

export const SkeletonApbDesa = () => (
    <Kerangka label="APB Desa" className="py-8 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
                <div className="order-2 hidden h-80 rounded-3xl bg-slate-200 md:order-1 md:block" />
                <div className="order-1 flex flex-col items-center md:order-2 md:items-start">
                    <Garis className="h-8 w-40 bg-primary/20 sm:h-9 lg:h-10" />
                    <Garis className="mt-3 h-4 w-80 max-w-full" />
                    <div className="mt-6 w-full rounded-3xl border border-primary/20 bg-primary/10 p-4 sm:p-6">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="space-y-4 rounded-2xl bg-white p-4">
                                    <div className="flex items-center justify-between">
                                        <Garis className="h-3 w-20" />
                                        <div className="h-8 w-8 rounded-full bg-slate-100" />
                                    </div>
                                    <Garis className="ml-auto h-6 w-36" />
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 flex flex-col items-center gap-2 rounded-2xl bg-white p-4">
                            <Garis className="h-3 w-28" />
                            <Garis className="h-7 w-48" />
                        </div>
                    </div>
                    <div className="mt-6 h-12 w-full rounded-full border-2 border-primary/20 sm:w-40" />
                </div>
            </div>
        </div>
    </Kerangka>
);

export const SkeletonBerita = () => (
    <Kerangka label="berita desa" className="py-8 md:py-12">
        <Judul />
        <div className="mt-6 flex gap-4 overflow-hidden sm:grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="w-[82%] shrink-0 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5 sm:w-full">
                    <div className="h-44 bg-slate-200 sm:h-48" />
                    <div className="space-y-2 p-4">
                        <Garis className="h-4 w-full" />
                        <Garis className="h-4 w-3/4" />
                        <div className="flex justify-between pt-3">
                            <Garis className="h-3 w-20" />
                            <Garis className="h-3 w-10" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </Kerangka>
);

export const SkeletonGaleri = () => (
    <Kerangka label="galeri desa" className="py-8 md:py-12">
        <Judul />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-2xl bg-slate-200" />
            ))}
        </div>
    </Kerangka>
);

export const SkeletonPotensi = () => (
    <Kerangka label="potensi desa" className="py-8 md:py-12">
        <div className="rounded-2xl bg-white p-4 shadow-lg md:flex md:items-center md:gap-10 md:p-8">
            <div className="mb-4 flex flex-col items-center gap-2 md:mb-0 md:w-1/3 md:items-start">
                <Garis className="h-8 w-44 bg-primary/20 md:h-9" />
                <Garis className="h-4 w-full" />
                <Garis className="h-4 w-5/6" />
                <Garis className="h-4 w-2/3" />
                <div className="mt-2 h-11 w-44 rounded-full border-2 border-primary/20" />
            </div>
            <div className="h-56 rounded-xl bg-slate-200 sm:h-72 md:h-80 md:w-2/3" />
        </div>
    </Kerangka>
);
