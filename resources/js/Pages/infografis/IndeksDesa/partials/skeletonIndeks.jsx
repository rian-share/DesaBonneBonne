// Kerangka pemuatan infografis Indeks Desa; tata letak meniru indeksDesa.jsx bagian per bagian
// (hero, tangga status, sorotan, 6 dimensi, grafik, komposisi, rincian) agar halaman tidak bergeser saat data masuk.
const Garis = ({ className = '' }) => <div className={`rounded-md bg-slate-200 ${className}`} />;
const Kartu = ({ className = '', children }) => <div className={`rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-6 ${className}`}>{children}</div>;

const Judul = () => (
    <div className="mt-10 flex flex-col items-center gap-2"><Garis className="h-8 w-80 max-w-full bg-primary/20" /><Garis className="h-4 w-96 max-w-full" /></div>
);

const SkeletonIndeks = () => (
    <div aria-busy="true" aria-label="Memuat data Indeks Desa" className="animate-pulse">
        {/* hero + gauge */}
        <Kartu className="mt-6 grid items-center gap-8 sm:p-8 lg:grid-cols-[1fr_360px] lg:p-10">
            <div>
                <div className="flex justify-between gap-3"><div className="h-6 w-56 rounded-full bg-primary/15" /><div className="h-9 w-40 rounded-lg bg-primary/30" /></div>
                <Garis className="mt-3 h-11 w-72 max-w-full bg-primary/20" />
                <div className="mt-3 space-y-2"><Garis className="h-4 w-full" /><Garis className="h-4 w-5/6" /></div>
                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {[0, 1, 2, 3].map((i) => <div key={i} className="h-14 rounded-2xl bg-slate-100" />)}
                </div>
            </div>
            <div className="flex flex-col items-center rounded-3xl bg-slate-50 p-5">
                <Garis className="h-3 w-36" />
                <div className="mt-4 h-28 w-56 rounded-t-full border-[18px] border-b-0 border-primary/20" />
                <Garis className="mt-4 h-8 w-40 rounded-full" />
            </div>
        </Kartu>

        {/* tangga status */}
        <Kartu className="mt-6">
            <Garis className="h-6 w-56 bg-primary/20" />
            <div className="mt-12 flex gap-1">
                {[0, 1, 2, 3, 4].map((i) => <div key={i} className="flex-1 space-y-2"><div className="h-3 rounded-full bg-slate-200" /><Garis className="h-3 w-3/4" /></div>)}
            </div>
        </Kartu>

        {/* sorotan: total skor, perubahan nilai, perubahan status, dimensi terkuat/terlemah */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
                <div key={i} className="space-y-2.5 rounded-2xl bg-white p-4 shadow-md ring-1 ring-black/5">
                    <Garis className="h-3 w-28" />
                    <Garis className={i === 3 ? 'h-4 w-full' : 'h-7 w-32'} />
                    {i === 3 && <Garis className="h-4 w-4/5" />}
                </div>
            ))}
        </div>

        <Judul />
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-3 rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5">
                    <div className="h-11 w-11 rounded-xl bg-primary/20" />
                    <Garis className="h-4 w-40" /><Garis className="h-8 w-24" />
                    <div className="h-2 rounded-full bg-slate-100" />
                    <div className="flex justify-between"><Garis className="h-3 w-24" /><Garis className="h-3 w-20" /></div>
                </div>
            ))}
        </div>

        <Judul />
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Kartu>
                <Garis className="h-5 w-40" /><Garis className="mt-1.5 h-3.5 w-56" />
                <div className="mt-4 grid h-80 place-items-center"><div className="h-64 w-64 rounded-full border-2 border-dashed border-slate-200" /></div>
            </Kartu>
            <Kartu>
                <Garis className="h-5 w-52" /><Garis className="mt-1.5 h-3.5 w-64" />
                <div className="mt-4 h-72 rounded-2xl bg-gradient-to-t from-primary/15 to-transparent" />
                <div className="mt-3 flex flex-wrap gap-3">{[0, 1, 2, 3, 4].map((i) => <Garis key={i} className="h-3 w-16" />)}</div>
            </Kartu>
        </div>
        <Kartu className="mt-6">
            <Garis className="h-5 w-72 max-w-full" /><Garis className="mt-1.5 h-3.5 w-60" />
            <div className="mt-5 h-6 rounded-full bg-primary/15" />
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-14 rounded-2xl bg-slate-100" />)}
            </div>
        </Kartu>

        <Judul />
        <div className="mt-5 space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                    <div className="flex items-center gap-4 p-4">
                        <div className="h-10 w-10 rounded-xl bg-primary/20" />
                        <div className="flex-1 space-y-1.5"><Garis className="h-4 w-48" /><Garis className="h-3 w-32" /></div>
                        <div className="hidden h-2 w-40 rounded-full bg-slate-100 sm:block" />
                        <Garis className="h-6 w-14" />
                    </div>
                    {/* akordeon pertama terbuka sejak awal (3 sub-dimensi Layanan Dasar) */}
                    {i === 0 && (
                        <div className="divide-y divide-slate-100 border-t border-slate-100 px-4 pb-2">
                            {[0, 1, 2].map((j) => (
                                <div key={j} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3.5 sm:grid-cols-[minmax(0,1fr)_12rem_auto]">
                                    <div className="space-y-1.5"><Garis className="h-4 w-40" /><Garis className="h-3 w-48 max-w-full" /></div>
                                    <div className="col-span-2 row-start-2 h-2 rounded-full bg-slate-100 sm:col-span-1 sm:col-start-2 sm:row-start-1" />
                                    <div className="space-y-1.5 sm:col-start-3 sm:row-start-1"><Garis className="ml-auto h-4 w-14" /><Garis className="ml-auto h-3 w-10" /></div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ))}
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-primary/30 p-5 sm:grid-cols-3">
            {[0, 1, 2].map((i) => <div key={i} className="space-y-2"><div className="h-3 w-24 rounded bg-white/40" /><div className="h-7 w-36 rounded-lg bg-white/40" /></div>)}
        </div>
    </div>
);
export default SkeletonIndeks;
