import { useEffect, useState } from "react"
const useFilterInputan = (kategori) => {

    const [showJam, setShowJam] = useState(false);
    const [showKontak, setShowKontak] = useState(false);
    const [showHarga, setShowHarga] = useState(false);

    useEffect(
        _ => {
            let jam = ['umkm', 'wisata', 'posyandu', 'fasilitas_umum'].includes(kategori);
            let kontak = ['aparat_desa', 'kepala_dusun', 'posyandu', 'umkm', 'wisata', 'fasilitas_umum'].includes(kategori);
            let harga = ['fasilitas_umum', 'umkm', 'wisata'].includes(kategori);
            setShowJam(jam);
            setShowHarga(harga);
            setShowKontak(kontak);
        },
        [kategori]
    )

    return { showJam, showKontak, showHarga }
}
export default useFilterInputan;