import { WARNA } from '../../../../features/infografis/kartu';

// ikon berdasarkan kata kunci nama program (nama bebas diisi admin)
const IKON = [
    [/blt|tunai langsung/i, 'bx-money-withdraw'],
    [/pkh|keluarga harapan/i, 'bx-home-heart'],
    [/bpnt|pangan|beras|sembako/i, 'bx-basket'],
    [/bpjs|kesehatan|pbi/i, 'bx-plus-medical'],
    [/rtlh|rumah/i, 'bx-building-house'],
    [/lansia/i, 'bx-donate-heart'],
    [/pendidikan|pip|sekolah/i, 'bx-book-reader'],
];
export const ikonProgram = (nama = '') => IKON.find(([pola]) => pola.test(nama))?.[1] ?? 'bx-gift';

export const warnaKe = (i) => WARNA.seri[i % WARNA.seri.length];

export const Kartu = ({ judul, sub, children, className = '' }) => (
    <div className={`rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-6 ${className}`}>
        <h3 className="font-bold text-slate-800">{judul}</h3>
        {sub && <p className="text-xs text-slate-500 sm:text-sm">{sub}</p>}
        {children}
    </div>
);

export const JudulBagian = ({ judul, sub }) => (
    <div className="text-center">
        <h2 className="text-xl font-bold text-primary sm:text-2xl lg:text-3xl">{judul}</h2>
        {sub && <p className="mt-1 text-sm font-medium text-slate-500 sm:text-base">{sub}</p>}
    </div>
);
