import 'chart.js/auto'; // registrasi semua komponen chart.js untuk react-chartjs-2

// warna turunan tema (primary taupe) agar grafik serasi dengan website
export const WARNA = {
    L: '#8a7760',
    P: '#d4a373',
    seri: ['#8a7760', '#d4a373', '#6b8f71', '#c97b63', '#5f7a8a', '#b8a07e', '#9c6b98', '#7d9cb3'],
};

export const angka = (n) => Number(n ?? 0).toLocaleString('id-ID');
export const rupiah = (n) => (n < 0 ? '-Rp' : 'Rp') + angka(Math.abs(Math.round(n ?? 0)));
// untuk sumbu grafik: Rp1,6 M / Rp450 jt
export const rupiahSingkat = (n) => {
    const abs = Math.abs(n);
    if (abs >= 1e9) return `Rp${(n / 1e9).toLocaleString('id-ID', { maximumFractionDigits: 2 })} M`;
    if (abs >= 1e6) return `Rp${(n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} jt`;
    return rupiah(n);
};
export const persen = (n, total) => (total ? ((n / total) * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 }) : '0') + '%';

// pembungkus tiap bagian: judul + subjudul + kartu putih
export const Bagian = ({ judul, sub, className = '', children }) => (
    <section className={`mt-10 ${className}`}>
        <div className="text-center">
            <h2 className="text-xl font-bold text-primary sm:text-2xl lg:text-3xl">{judul}</h2>
            {sub && <p className="mt-1 text-sm font-medium text-slate-500 sm:text-base">{sub}</p>}
        </div>
        <div className="mt-5 rounded-3xl bg-white p-4 shadow-lg ring-1 ring-black/5 sm:p-6">{children}</div>
    </section>
);

// daftar batang horizontal sederhana: teks tetap terbaca tanpa grafik (dipakai perkawinan & agama)
export const DaftarBatang = ({ data, total }) => {
    const maks = Math.max(1, ...data.map((d) => d.jumlah));
    return (
        <ul className="space-y-4">
            {data.map((d, i) => (
                <li key={d.label}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                        <span className="font-semibold text-slate-700">{d.label}</span>
                        <span className="shrink-0 text-slate-500">
                            <b className="text-slate-800">{angka(d.jumlah)}</b> jiwa · {persen(d.jumlah, total)}
                        </span>
                    </div>
                    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(d.jumlah / maks) * 100}%`, backgroundColor: WARNA.seri[i % WARNA.seri.length] }} />
                    </div>
                </li>
            ))}
        </ul>
    );
};
