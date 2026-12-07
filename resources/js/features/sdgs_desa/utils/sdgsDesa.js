// ikon resmi tiap tujuan tersimpan di public/img/SDGS{nomor}.webp
export const gambarTujuan = (no) => `/img/SDGS${no}.webp`;

// rata-rata skor yang sudah terisi; dipakai sebagai pembanding skor total yang diisi manual
export const rataRata = (skor) => {
    const terisi = Object.values(skor).filter((v) => v !== '' && v !== null).map(Number);
    return terisi.length ? terisi.reduce((a, b) => a + b, 0) / terisi.length : 0;
};

// gaya chip selisih terhadap tahun sebelumnya
export const gayaSelisih = (selisih) =>
    selisih > 0 ? 'text-emerald-700 bg-emerald-50' : selisih < 0 ? 'text-rose-700 bg-rose-50' : 'text-stone-600 bg-stone-100';
