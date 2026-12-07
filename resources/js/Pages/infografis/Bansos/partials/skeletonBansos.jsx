// Kerangka pemuatan bagian data bansos; tata letak meniru bansos.jsx (ringkasan, kartu program, 4 grafik, catatan)
// agar halaman tidak bergeser saat data masuk. Hero cek NIK tidak ikut, karena tampil tanpa menunggu data.
const Garis = ({ className = '' }) => <div className={`rounded-md bg-slate-200 ${className}`} />;
const Kartu = ({ className = '', children }) => <div className={`rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-6 ${className}`}>{children}</div>;
const Judul = () => (
    <div className="mt-10 flex flex-col items-center gap-2"><Garis className="h-8 w-80 max-w-full bg-primary/20" /><Garis className="h-4 w-96 max-w-full" /></div>
);

const Legenda = ({ n = 2 }) => (
    <div className="mt-3 flex justify-center gap-4">{Array.from({ length: n }).map((_, i) => <Garis key={i} className="h-3 w-20" />)}</div>
);

const SkeletonBansos = () => (
    <div aria-busy="true" aria-label="Memuat data bantuan sosial" className="animate-pulse">
        <Judul />
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
                <div key={i} className="space-y-2.5 rounded-2xl bg-white p-4 shadow-md ring-1 ring-black/5">
                    <div className="h-10 w-10 rounded-xl bg-primary/20" /><Garis className="h-3 w-28" /><Garis className="h-7 w-24" /><Garis className="h-3 w-36" />
                    {i === 3 && <div className="h-1.5 rounded-full bg-slate-100" />}
                </div>
            ))}
        </div>

        <Judul />
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-3 rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5">
                    <div className="flex justify-between"><div className="h-11 w-11 rounded-xl bg-primary/20" /><Garis className="h-6 w-24 rounded-full" /></div>
                    <Garis className="h-4 w-48" /><Garis className="h-8 w-32" />
                    <div className="h-2 rounded-full bg-slate-100" />
                    <div className="flex justify-between"><Garis className="h-3 w-24" /><Garis className="h-3 w-14" /></div>
                </div>
            ))}
        </div>

        <Judul />
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Kartu>
                <Garis className="h-5 w-52" /><Garis className="mt-1.5 h-3.5 w-64" />
                <div className="mt-4 flex h-[422px] flex-col">
                    <div className="flex flex-1 flex-col justify-around">
                        {[85, 70, 70, 90, 55, 40].map((w, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <Garis className="h-3 w-20 shrink-0" />
                                <div className="flex-1 space-y-1">
                                    <div className="h-3.5 rounded-md bg-primary/25" style={{ width: `${w * 0.85}%` }} />
                                    <div className="h-3.5 rounded-md bg-primary/10" style={{ width: `${w}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <Legenda />
                </div>
            </Kartu>
            <Kartu>
                <Garis className="h-5 w-52" /><Garis className="mt-1.5 h-3.5 w-64" />
                <div className="mt-4 flex h-72 flex-col">
                    <div className="flex flex-1 items-end justify-around gap-4 border-b border-slate-100 px-4">
                        {[90, 85, 90, 75].map((t, i) => (
                            <div key={i} className="flex w-12 flex-col gap-0.5" style={{ height: `${t}%` }}>
                                <div className="flex-1 rounded-t-md bg-slate-100" />
                                <div className="h-2/5 rounded-b-md bg-primary/25" />
                            </div>
                        ))}
                    </div>
                    <Legenda />
                </div>
            </Kartu>
            {[0, 1].map((i) => (
                <Kartu key={i}>
                    <Garis className="h-5 w-44" /><Garis className="mt-1.5 h-3.5 w-56" />
                    <div className="mt-4 grid items-center gap-6 sm:grid-cols-2">
                        <div className="mx-auto h-52 w-52 rounded-full border-[26px] border-primary/15" />
                        <div className="space-y-2.5">{[0, 1, 2].map((j) => <div key={j} className="h-11 rounded-xl bg-slate-100" />)}</div>
                    </div>
                </Kartu>
            ))}
        </div>
        <Garis className="mx-auto mt-6 h-3 w-[32rem] max-w-full" />
    </div>
);
export default SkeletonBansos;
