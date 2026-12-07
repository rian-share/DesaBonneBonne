import { useMemo } from "react";
export const usePecahTahun = (tahun_anggaran = []) => {
    const data = useMemo(
        _ => {
            if (tahun_anggaran.length > 0) {
                return tahun_anggaran.filter(
                    (v, i) => tahun_anggaran.indexOf(v) === i
                ).sort((a,b) => b-a)
            }
            return []
        }
        , [tahun_anggaran])
    return data
}

const useFilterKelompoks = (apbsKelompok = [], activeTab, selectedTahun, searchQuery) => {
    const data = useMemo(
        _ => {
            if (apbsKelompok.length > 0) return apbsKelompok.filter(v => {
                const tahun = Number(v.tahun_anggaran) === Number(selectedTahun);
                const activ = activeTab === 'Semua' || v.jenis === activeTab;
                const search = v.nama_kelompok.toLowerCase().includes(searchQuery.toLowerCase()) || v.items?.filter(
                    v => v.uraian?.toLowerCase().includes(searchQuery.toLowerCase())
                )
                return tahun && activ && search
            })
            return []
        }
        , [apbsKelompok, activeTab, selectedTahun, searchQuery])
    return data;
}
export default useFilterKelompoks;