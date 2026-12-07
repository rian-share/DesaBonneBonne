import { useMemo } from "react";
import {isBulanIni} from '../../../utils/cekBulan';
const useKalkulasiPenduduk = (kependudukan = []) => {
    // warga pindah/meninggal bukan lagi penduduk desa; sama dengan hitungan di beranda (Index::index)
    const aktif = useMemo(() => kependudukan.filter(v => v.status_mutasi !== 'Pindah' && v.status_mutasi !== 'Meninggal'), [kependudukan]);

    const totalPenduduk = aktif.length;

    const totalKepalaKeluarga = useMemo(() => new Set(aktif.map(v => v.no_kk)).size, [aktif]);

    const rasioJenisKelamin = useMemo(() => {
        const laki = aktif.filter(v => v.jenis_kelamin === 'L').length;
        return `${laki} / ${aktif.length - laki}`;
    }, [aktif])

    const mutasiBulanIni = useMemo(() => {
        const datangAtauPindah = kependudukan.reduce((acu, cur) => {
           let BulanIni = isBulanIni(cur.updated_at);
           (BulanIni && (cur.status_mutasi === 'Pindah' || cur.status_mutasi === 'Datang')) && acu.push(cur.status_mutasi)
           return acu
        },[]).length;

        const meninggal = kependudukan.reduce((acu, cur) => {
            let BulanIni = isBulanIni(cur.updated_at);
            (BulanIni && cur.status_mutasi === 'Meninggal') && acu.push(cur.status_mutasi);
            return acu;
        }, []).length

        return {datangAtauPindah:datangAtauPindah, meninggal:meninggal}
    }, [kependudukan]);
    return { totalPenduduk, totalKepalaKeluarga, rasioJenisKelamin, mutasiBulanIni }
}
export default useKalkulasiPenduduk;