import { useEffect, useMemo } from "react";
import { usePage } from "@inertiajs/react";
export const useCountPengajuan = (data = []) => {
    const value = useMemo(
        _ => {
            const totalPengajuan = data.length;
            const totalPending = data.filter(v => v.status === 'Pending').length;
            const totalMintaDiparaf = data.filter(v => v.status === 'Diverifikasi_Pelayanan').length;
            const totalParaf = data.filter(v => v.status === 'Diparaf').length;
            const totalDisetujui = data.filter(v => v.status === 'Disetujui').length;
            const totalDitolak = data.filter(v => v.status === 'Ditolak').length;
            return {
                totalPending,
                totalPengajuan,
                totalMintaDiparaf,
                totalParaf,
                totalDisetujui,
                totalDitolak
            }
        }, [data]
    )
    return value;
}

export const useFilterJenisSurat = (data = []) => {
    const value = useMemo(
        _ => {
            const v = data.reduce((acu, cur) => {
                const l = cur.nama_surat;
                const i = cur.id;
                acu.push({
                    id: i,
                    label: l
                });
                return acu
            }, [])
            return v
        }, [data]
    )

    return [{
        id: 'All',
        label: 'All'
    }, ...value];
}

export const useFilterPengajuan = (pengajuan_surat = [], status, jenis, search) => {
    console.log(pengajuan_surat)
    console.log(status)
    console.log(jenis)
    console.log(search)
    const data = useMemo(
        _ => {
            return pengajuan_surat.filter(
                v => {
                    if (status !== 'All' && v.status !== status) return false
                    if (jenis !== 'All' && v.jenis_surat_id !== jenis) return false;
                    const pencarian = String(search);
                    if (pencarian.trim()) {
                        console.log(pencarian)
                        const noPengajuan = String(v.nomor_pengajuan).toLowerCase().includes(pencarian.trim().toLowerCase());
                        const nik = String(v.penduduk.nik).toLowerCase().includes(pencarian.trim().toLowerCase());
                        const nama = String(v.penduduk.nama_lengkap).toLowerCase().includes(pencarian.trim().toLowerCase());
                        const surat = String(v.jenis_surat.nama_surat).toLowerCase().includes(pencarian.trim().toLowerCase());
                        console.log(pencarian)
                        console.log(String(v.penduduk.nama_lengkap).toLowerCase() === pencarian.trim().toLowerCase)
                        return noPengajuan || nik || nama || surat
                    }
                    return true
                }
            ) || []
        }
        , [pengajuan_surat, status, jenis, search]);
    console.log(data)
    return data
}

export const useScrollToItemAkses = async (setSelectedStatus, data = [], setActiveItemId) => {
    const { url } = usePage();
    useEffect(_ => {
        const urlSementara = url.split('?')?.[1];
        const urlFix = new URLSearchParams(urlSementara);
        const dataPengaju = data.find(v => v.nomor_pengajuan == urlFix.get('no_reg')) || null;
        dataPengaju && setSelectedStatus(dataPengaju?.status);
        dataPengaju && setActiveItemId(dataPengaju?.id);
        if (urlFix.get('no_reg')) {
            setTimeout(
                _ => {
                    const element = document.getElementById(urlFix.get('no_reg'));
                    console.log(element);
                    element?.scrollIntoView(
                        {
                            block:'center',
                            behavior: "smooth"
                        }
                    )
                },
                300
            )
        }
    }, [data])
}