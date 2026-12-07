import { useEffect } from "react";
import { usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
const useNotificationWa = (repeat_send_wa, setRepeat_send_wa) => {
    const { send_wa } = usePage().props.flash || {};
    const { data } = send_wa || repeat_send_wa || {};
    useEffect(
        _ => {
            if (send_wa?.status || repeat_send_wa) {
                console.log('coba send');
                const send_to_sekdes = _ => {
                    console.log(data.no_wa)
                    const urlSurat = route(route().current(), { no_reg: data.nomor_pengajuan })
                    const pesan = `Yth. Sekretaris Desa Bonne-Bonne,
Terdapat permohonan surat warga yang telah diverifikasi kelengkapan berkasnya dan *menunggu paraf* Anda:
• *No. Pengajuan:* ${data.nomor_pengajuan}
• *Jenis Surat:* ${data.nama_surat}
• *Nama Pemohon:* ${data.nama_lengkap}
• *NIK:* ${data.nik}
Silakan periksa draf surat dan berikan paraf melalui tautan berikut:
${urlSurat}
Terima kasih.`;
                    const url_wa = `https://wa.me/${data.no_wa}?text=${encodeURIComponent(pesan)}`;
                    window.open(url_wa, '_blank')
                }

                const send_to_kepdes = _ => {
                    const urlSurat = route(route().current(), { no_reg: data.no_reg })
                    const pesan = `Yth. Bapak Kepala Desa Bonne-Bonne,
                    Terdapat permohonan surat warga yang telah diverifikasi dan diparaf, serta *siap untuk ditandatangani*:
                    • *No. Surat:* ${pengajuan.nomor_surat}
                    • *Jenis Surat:* ${pengajuan.jenis_surat.nama_surat}
                    • *Nama Pemohon:* ${pengajuan.penduduk.nama_lengkap}
                    • *NIK:* ${pengajuan.penduduk.nik}
                    Silakan tinjau pratinjau dokumen dan berikan persetujuan tanda tangan melalui tautan berikut:
                    ${urlSurat}
                    Terima kasih.`;
                    const url_wa = `https://wa.me/${data.no_wa}?text=${encodeURIComponent(pesan)}`;
                    window.open(url_wa, '_blank')
                }

                switch (data.target) {
                    case 'sekdes':
                        send_to_sekdes()
                        break;
                    case 'kepdes':
                        send_to_kepdes()
                }
            }
            if (repeat_send_wa) setRepeat_send_wa(null)
        }, [send_wa, repeat_send_wa]
    )
}
export default useNotificationWa;