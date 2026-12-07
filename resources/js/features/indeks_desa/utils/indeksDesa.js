// Warna per dimensi, urutan tetap (sudah divalidasi aman untuk buta warna). Jangan diacak/diulang.
export const WARNA_DIMENSI = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17'];

// Badge status per peringkat (1 = Sangat Tertinggal ... 5 = Mandiri); selalu tampil bersama nama status
const GAYA_STATUS = {
    1: 'bg-rose-50 text-rose-700 ring-rose-200',
    2: 'bg-orange-50 text-orange-700 ring-orange-200',
    3: 'bg-amber-50 text-amber-700 ring-amber-200',
    4: 'bg-sky-50 text-sky-700 ring-sky-200',
    5: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
};

export const gayaStatus = (peringkat) => GAYA_STATUS[peringkat] ?? 'bg-stone-100 text-stone-600 ring-stone-200';

export const cariStatus = (nilai, daftarStatus) => {
    if (nilai === '' || nilai === null || nilai === undefined) return null;
    const n = Number(nilai);
    if (Number.isNaN(n)) return null;
    return daftarStatus.find(s => n >= s.nilai_min && n <= s.nilai_max) ?? null;
};

export const persen = (skor, maks) => (maks > 0 ? (skor / maks) * 100 : 0);

// Sama dengan backend: total skor ÷ total skor maksimal × 100, dibulatkan 2 desimal
export const hitungNilai = (skor, dimensi) => {
    const subs = dimensi.flatMap(d => d.sub_dimensi);
    const total = subs.reduce((a, s) => a + (Number(skor[s.id]) || 0), 0);
    const maks = subs.reduce((a, s) => a + s.skor_maks_default, 0);
    return maks ? Math.round((total * 10000) / maks) / 100 : 0;
};

export const formatAngka = (n, digit = 2) =>
    Number(n ?? 0).toLocaleString('id-ID', { minimumFractionDigits: digit, maximumFractionDigits: digit });

export const formatTanggal = (tanggal) =>
    tanggal ? new Date(tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-';

// Susun skor satu tahun mengikuti struktur dimensi → sub-dimensi, lengkap dengan total & persen capaian
export const rekapDimensi = (indeks, dimensi) => {
    const skorMap = new Map((indeks?.skor ?? []).map(s => [s.sub_dimensi_id, s]));
    return dimensi.map((d, i) => {
        const sub = d.sub_dimensi.map(s => {
            const v = skorMap.get(s.id);
            const skor = v?.skor ?? 0;
            const skor_maks = v?.skor_maks ?? s.skor_maks_default;
            return { ...s, skor, skor_maks, persen: persen(skor, skor_maks) };
        });
        const skor = sub.reduce((a, s) => a + s.skor, 0);
        const skor_maks = sub.reduce((a, s) => a + s.skor_maks, 0);
        return { ...d, warna: WARNA_DIMENSI[i] ?? '#a8a29e', sub, skor, skor_maks, persen: persen(skor, skor_maks) };
    });
};

// Pecah label panjang jadi beberapa baris (2 kata per baris) untuk label chart
export const labelBaris = (teks) => teks.match(/\S+(\s+\S+)?/g) ?? [teks];
