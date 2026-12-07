// Kerangka pemuatan infografis APB Desa. Tata letak meniru apbs.jsx per ukuran layar
// (HP: grafik area & donat, desktop: grafik batang) agar halaman tidak bergeser saat data
// susulan (Inertia::defer grup 'apbs') masuk.
import { KARTU, LEBAR } from './umum';

const Garis = ({ className = '' }) => <div className={`rounded-md bg-slate-200 ${className}`} />;

// kartu ringkasan: label kecil + nominal
const Nilai = ({ className = '' }) => (
    <div className={`space-y-2 p-3.5 ${className}`}>
        <div className="flex items-center gap-2"><div className="h-3.5 w-3.5 rounded-sm bg-slate-200" /><Garis className="h-4 w-24" /></div>
        <Garis className="h-8 w-52 max-w-full" />
    </div>
);

const Header = () => (
    <div className="mx-auto mt-10 lg:w-[95%] xl:w-[90%] 2xl:w-[80%]">
        <Garis className="h-10 w-[28rem] max-w-full bg-primary/20" />
        <Garis className="mt-2 h-6 w-[36rem] max-w-full" />
        <Garis className="mt-1.5 h-6 w-48 md:hidden" />
        {/* dropdown tahun */}
        <div className="mb-3 ml-auto mt-4 flex h-10 w-full items-center justify-between rounded-lg bg-primary/30 px-3 md:h-14 md:w-1/2">
            <Garis className="h-4 w-24 bg-white/50" />
            <div className="h-3 w-3 rounded-sm bg-white/50" />
        </div>
        <div className="flex flex-col gap-3 md:grid md:grid-cols-2">
            <div className="rounded-md border border-gray-200 bg-white shadow-sm"><Nilai /></div>
            <div className="rounded-md border border-gray-200 bg-white shadow-sm"><Nilai /></div>
            <div className="col-span-2 divide-y divide-gray-200 rounded-md border border-gray-200 bg-white shadow-sm">
                <div className="p-3.5"><Garis className="h-5 w-28" /></div>
                <div className="md:grid md:grid-cols-2">
                    <Nilai className="md:border-r md:border-gray-200" />
                    <Nilai />
                </div>
                <div className="flex items-center justify-center gap-2 p-4">
                    <Garis className="h-5 w-32" /><Garis className="h-8 w-40" />
                </div>
            </div>
        </div>
    </div>
);

// grafik batang versi desktop
const Batang = ({ tinggi, ganda = false }) => (
    <div className={`${KARTU} mt-10 hidden flex-col md:flex`}>
        <Garis className="mb-6 h-8 w-96 max-w-full bg-primary/20" />
        <div className="flex aspect-[2/1] w-full items-end justify-around gap-6 border-b border-l border-slate-100 px-6 pt-6">
            {tinggi.map((h, i) => (
                <div key={i} className="flex h-full w-full max-w-28 items-end justify-center gap-1.5">
                    <div className="w-full rounded-t-md bg-primary/25" style={{ height: `${h}%` }} />
                    {ganda && <div className="w-full rounded-t-md bg-primary/15" style={{ height: `${h - 4}%` }} />}
                </div>
            ))}
        </div>
    </div>
);

// donat interaktif versi HP
const Donat = () => (
    <div className={`${KARTU} mt-10 flex flex-col items-center md:hidden`}>
        <Garis className="mb-4 h-7 w-48 bg-primary/20" />
        <div className="mb-2 aspect-square w-full p-2">
            <div className="h-full w-full rounded-full border-[2.75rem] border-primary/15" />
        </div>
        <div className="min-h-[56px]" />
    </div>
);

const Akordeon = ({ baris, className = 'mt-5' }) => (
    <div className={`${LEBAR} flex flex-col gap-3 ${className}`}>
        {Array.from({ length: baris }).map((_, i) => (
            <div key={i} className="flex items-start justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:items-center md:gap-10">
                <div className="flex flex-col gap-1.5">
                    <Garis className="h-5 w-36 md:w-48" />
                    <div className="h-4 w-40 rounded-full bg-primary/15 md:hidden" />
                </div>
                <div className="hidden h-8 flex-1 rounded-full bg-primary/15 md:block" />
                <div className="flex items-center gap-1">
                    <Garis className="h-5 w-28 md:w-36" />
                    <div className="h-4 w-4 rounded-sm bg-slate-200" />
                </div>
            </div>
        ))}
    </div>
);

const SkeletonApbs = () => (
    <div aria-busy="true" aria-label="Memuat APB Desa" className="animate-pulse">
        <Header />

        {/* tahun ke tahun: HP grafik area, desktop grafik batang */}
        <div className={`${KARTU} mt-10 md:hidden`}>
            <div className="mb-6 flex flex-col items-center gap-2">
                <Garis className="h-6 w-56 bg-primary/20" /><Garis className="h-6 w-40 bg-primary/20" />
            </div>
            <div className="h-[220px] w-full rounded-t-[3rem] bg-gradient-to-t from-primary/25 to-primary/5" />
            <div className="mt-3 flex justify-center gap-5"><Garis className="h-4 w-24" /><Garis className="h-4 w-20" /></div>
        </div>
        <Batang tinggi={[62, 70, 82]} ganda />

        {/* pendapatan: grafik hanya desktop, akordeon semua layar */}
        <Batang tinggi={[12, 85, 8]} />
        <Akordeon baris={3} className="mt-10" />

        {/* belanja */}
        <Batang tinggi={[55, 80, 30, 25, 12]} />
        <Donat />
        <Akordeon baris={5} />

        {/* pembiayaan */}
        <Donat />
        <Batang tinggi={[75, 45]} />
        <Akordeon baris={2} />
    </div>
);
export default SkeletonApbs;
