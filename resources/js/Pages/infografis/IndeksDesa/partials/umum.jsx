import { WARNA } from '../../../../features/infografis/kartu';
import { rekapDimensi } from '../../../../features/indeks_desa/utils/indeksDesa';

// warna status per peringkat (1 = Sangat Tertinggal ... 5 = Mandiri), selaras dengan badge gayaStatus di admin
export const WARNA_STATUS = { 1: '#e11d48', 2: '#ea580c', 3: '#d97706', 4: '#0284c7', 5: '#059669' };

const IKON_DIMENSI = { LD: 'bx-plus-medical', SOS: 'bx-group', EKO: 'bx-store-alt', LING: 'bx-leaf', AKS: 'bx-trip', TKP: 'bx-building-house' };

// rekap sama dengan admin (rekapDimensi), warna diganti palet infografis agar serasi dengan halaman lain
export const siapkanRekap = (indeks, dimensi) =>
    indeks
        ? rekapDimensi(indeks, dimensi).map((d, i) => ({ ...d, warna: WARNA.seri[i % WARNA.seri.length], ikon: IKON_DIMENSI[d.kode] ?? 'bx-category' }))
        : null;

export const angka1 = (n) => Number(n ?? 0).toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// chip selisih (poin / persen) terhadap tahun sebelumnya
export const Selisih = ({ nilai, satuan = '', className = '' }) => {
    if (nilai === null || nilai === undefined) return null;
    const gaya = nilai > 0 ? 'bg-emerald-50 text-emerald-700' : nilai < 0 ? 'bg-rose-50 text-rose-700' : 'bg-slate-100 text-slate-600';
    const ikon = nilai > 0 ? 'bx-up-arrow-alt' : nilai < 0 ? 'bx-down-arrow-alt' : 'bx-minus';
    return (
        <span className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${gaya} ${className}`}>
            <i className={`bx ${ikon}`} aria-hidden="true" />
            {nilai > 0 ? '+' : ''}{angka1(nilai)}{satuan}
        </span>
    );
};
