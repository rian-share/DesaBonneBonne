import { useMemo } from "react";

export const sisaAnggaran = (kelompoks = [], selectedYear) => {
    return useMemo(() => {
        let pendapatan = 0;
        let belanja = 0;
        let penerimaanPembiayaan = 0;
        let pengeluaranPembiayaan = 0;

        kelompoks.forEach((k) => {
            if (Number(k.tahun_anggaran) === Number(selectedYear)) {
                const sumGroup = k.items?.reduce((acc, curr) => acc + Number(curr.anggaran), 0) || 0;
                const namaKelompokLower = k.nama_kelompok?.toLowerCase() || '';

                if (k.jenis === 'Pendapatan') {
                    pendapatan += sumGroup;
                } else if (k.jenis === 'Belanja') {
                    belanja += sumGroup;
                } else if (k.jenis === 'Pembiayaan') {
                    if (namaKelompokLower.includes('pengeluaran')) {
                        pengeluaranPembiayaan += sumGroup;
                    } else {
                        penerimaanPembiayaan += sumGroup;
                    }
                }
            }
        });

        const totalKapasitasPemasukan = pendapatan + penerimaanPembiayaan;
        const totalPengeluaran = belanja + pengeluaranPembiayaan;
        const netSurplusDefisit = totalKapasitasPemasukan - totalPengeluaran;
        
        const pembiayaanNetto = penerimaanPembiayaan - pengeluaranPembiayaan;
        const rasioBelanja = totalKapasitasPemasukan > 0 
            ? Math.min(Math.round((totalPengeluaran / totalKapasitasPemasukan) * 100), 100) 
            : 0;

        return { 
            pendapatan, 
            belanja, 
            penerimaanPembiayaan,
            pengeluaranPembiayaan,
            pembiayaanNetto,
            totalKapasitasPemasukan,
            totalPengeluaran,
            netSurplusDefisit, 
            rasioBelanja 
        };
    }, [kelompoks, selectedYear]);
};