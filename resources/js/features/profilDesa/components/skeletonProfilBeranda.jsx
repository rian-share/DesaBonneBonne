// pola bento harus sama dengan grid di profilBeranda.jsx
const Card = ({ className = '', children }) => (
    <div className={`bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-5 sm:p-6 flex flex-col gap-5 ${className}`}>
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 shrink-0" />
            <div className="space-y-2 flex-1">
                <div className="h-4 w-40 max-w-full rounded-lg bg-stone-200" />
                <div className="h-3 w-56 max-w-full rounded-md bg-stone-100" />
            </div>
        </div>
        {children}
    </div>
);

const Field = ({ tall = false }) => (
    <div className="space-y-1.5">
        <div className="h-3 w-24 rounded-md bg-stone-100" />
        <div className={`${tall ? 'h-20' : 'h-10'} rounded-xl bg-stone-100 border border-stone-200/80`} />
    </div>
);

const Tombol = () => <div className="mt-auto h-9 rounded-xl bg-primary/40" />;

export default function SkeletonProfilBeranda() {
    return (
        <div
            aria-busy="true"
            aria-label="Memuat pengaturan beranda dan profil desa"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse"
        >
            {/* Gambar beranda */}
            <Card className="md:col-span-2 lg:col-span-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="h-52 sm:h-60 md:col-span-2 rounded-2xl bg-stone-200/70" />
                    <div className="h-52 sm:h-60 rounded-2xl border-2 border-dashed border-stone-200 bg-bg" />
                </div>
            </Card>

            {/* Profil kepala desa */}
            <Card className="lg:row-span-2">
                <div className="flex items-center gap-4 bg-bg p-3 rounded-2xl border border-stone-200/70">
                    <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-2xl bg-stone-200/70 shrink-0" />
                    <div className="space-y-2">
                        <div className="h-8 w-32 rounded-xl bg-white border border-stone-200/80" />
                        <div className="h-3 w-40 rounded-md bg-stone-100" />
                    </div>
                </div>
                <Field />
                <div className="flex-1 space-y-1.5">
                    <div className="h-3 w-24 rounded-md bg-stone-100" />
                    <div className="h-full min-h-28 rounded-xl bg-stone-100 border border-stone-200/80" />
                </div>
                <Tombol />
            </Card>

            {/* Visi & misi */}
            <Card className="lg:col-span-2">
                <Field tall />
                <div className="space-y-2">
                    <div className="h-3 w-32 rounded-md bg-stone-100" />
                    {Array.from({ length: 3 }).map((_, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-primary/10 shrink-0" />
                            <div className="h-9 flex-1 rounded-xl bg-stone-100 border border-stone-200/80" />
                        </div>
                    ))}
                </div>
                <Tombol />
            </Card>

            {/* Jam pelayanan & kontak */}
            {[3, 3].map((jumlah, idx) => (
                <Card key={idx}>
                    {Array.from({ length: jumlah }).map((_, i) => <Field key={i} />)}
                    <Tombol />
                </Card>
            ))}

            {/* Wilayah desa: luas + 4 batas */}
            <Card className="md:col-span-2 lg:col-span-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {Array.from({ length: 5 }).map((_, i) => <Field key={i} />)}
                </div>
                <div className="h-9 w-full sm:w-44 sm:self-end rounded-xl bg-primary/40" />
            </Card>

            {/* Bagan struktur */}
            <Card className="md:col-span-2 lg:col-span-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Array.from({ length: 2 }).map((_, idx) => (
                        <div key={idx} className="rounded-2xl border border-stone-200/70 bg-bg p-3 space-y-3">
                            <div className="space-y-1.5 px-1">
                                <div className="h-3 w-48 max-w-full rounded-md bg-stone-200" />
                                <div className="h-3 w-56 max-w-full rounded-md bg-stone-100" />
                            </div>
                            <div className="h-56 sm:h-64 rounded-xl border-2 border-dashed border-stone-200 bg-white" />
                            <div className="h-9 rounded-xl bg-primary/40" />
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
