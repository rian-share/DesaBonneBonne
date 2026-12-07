import { useMemo } from "react";
const useFilterDocumentPpid = (ppid = [], search_query, tabActive) => {
    const data = useMemo(
        _ => {
            const value = ppid.filter(
                v => {
                    const tab = tabActive === 'Semua' || tabActive === v.kategori_ppid
                    const query = v.nama_sub_kategori.toLowerCase().includes(search_query.toLowerCase())
                        ||
                        v.ppid_document.some(
                            v => v.nama_dokumen.toLowerCase().includes(search_query.toLowerCase())
                        )
                        console.log(query)
                    return tab && query
                }
            )
            console.log(value)
            return value;
        }, [ppid, tabActive, search_query]
    )
    return data;
}
export default useFilterDocumentPpid;

export const useCariMatriks = (ppid_subkategori) => {
    const data = useMemo(
        _ => {
            let totalDocs = 0;
            let totalDownloads = 0;
            let berkalaCount = 0;
            let sertaMertaCount = 0;
            let setiapSaatCount = 0;

            ppid_subkategori.forEach(sub => {
                const docCount = sub.ppid_document?.length || 0;
                totalDocs += docCount;

                if (sub.kategori_ppid === "Berkala") berkalaCount += docCount;
                if (sub.kategori_ppid === "Serta Merta") sertaMertaCount += docCount;
                if (sub.kategori_ppid === "Setiap Saat") setiapSaatCount += docCount;

                sub.ppid_document.forEach(doc => {
                    totalDownloads += doc.download_count || 0;
                });
            });

            return { totalDocs, totalDownloads, berkalaCount, sertaMertaCount, setiapSaatCount };
        }, [ppid_subkategori]
    )
    return data;
}