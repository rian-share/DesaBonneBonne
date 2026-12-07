import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
export const useVerifikasi_Pelayanan = (id, setIsOpenForm) => {
    const { put, processing, reset, data, setData } = useForm({
        id: id,
        kirim_wa_sekdes: true
    });
    const submit = e => {
        e.preventDefault();
        put(route('admin.penyuratan.verifikasi.surat'), {
            onSuccess: page => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message)
                    reset()
                    setIsOpenForm(false)
                } else {
                    Alert.alertError(message)
                }
            },
            only: ['data_pengajuan', 'flash', 'errors']
        })
    }
    return { processing, submit, data, setData }
}

export const useCekStatusPengajuan = (hasil, setToast) => {
    const { get, processing, data, setData, errors, transform } = useForm({
        nomor_pengajuan: ''
    });
    const submit = e => {
        e.preventDefault();
        // satu kolom untuk dua jenis nomor: awalan ADU- = tiket pengaduan, selain itu nomor pengajuan surat
        const isPengaduan = data.nomor_pengajuan.trim().toUpperCase().startsWith('ADU-');
        transform(d => isPengaduan ? { nomor_tiket: d.nomor_pengajuan } : d);
        get(route(isPengaduan ? 'cek.status.pengaduan' : 'cek.status.pengajuan.surat'), {
            onSuccess: page => {
                const { status, message, data_pengajuan, data_pengaduan } = page.props.flash;
                if (status){
                    hasil.current = data_pengaduan ? { ...data_pengaduan, jenis: 'pengaduan' } : (data_pengajuan ?? null);
                }else{
                    hasil.current = null;
                }
                setToast(true);
            }
        }
        )
    }
    return { processing, submit, data, setData, errors }
}

export const useSendEmailToMasyarakat = _ => {
    const { put, processing, errors } = useForm();
    const submit = (id) => put(route('admin.send.emailTo.masyarakat', id), {
        onSuccess: (page) => {
            const { status, message } = page.props.flash;
            if (status) {
                Alert.alertSuccess(message);
            } else {
                Alert.alertError(message);
            }
        },
        only: ['data_pengajuan', 'errors']
    })
    return { submit, processing, errors }
}


export const useTolakPengajuan = (setIsOpenForm, value) => {
    const { processing, put, reset, data, setData, errors } = useForm({
        alasan_penolakan: '',
        user_id: value.user_id,
        id_surat: value.id_surat
    });
    const handlerDelete = (e) => {
        e.preventDefault();
        put(route('admin.penyuratan.tolak.pengajuan'), {
            onSuccess: page => {
                const { status, message } = page.props?.flash;
                if (status) {
                    Alert.alertSuccess(message);
                    setIsOpenForm(false);
                    reset();
                } else {
                    Alert.alertError(message);
                }
            },
            only: ['data_pengajuan', 'flash']
        })
    }
    return { handlerDelete, processing, data, setData, errors }
}