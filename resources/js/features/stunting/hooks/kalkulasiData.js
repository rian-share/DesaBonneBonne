import { useMemo } from "react"
const useKalkulasiData = (stunting) => {
    const terindikasiStunting = useMemo(() => {
        const value = stunting?.data?.filter(v => !(v.status_stunting === 'Sangat Pendek' || v.status_stunting === 'Pendek')).length
        return value;
    }, [stunting?.data]);

    const resikoGiziKurang = useMemo(() => {
        const value = stunting?.data?.filter(v => !(v.status_gizi === 'Gizi Buruk' || v.status_gizi === 'Gizi Kurang')).length
        return value;
    }, [stunting?.data]);

    const penerimaPMT = useMemo(() => {
        const value = stunting?.data?.filter(v => !!v.is_pmt).length
        return value;
    }, [stunting?.data])

return { terindikasiStunting, resikoGiziKurang, penerimaPMT }
}
export default useKalkulasiData