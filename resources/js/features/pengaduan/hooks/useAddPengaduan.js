import { useState } from "react";
import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
const useAddPengaduan = (setIsOpenForm) => {
    const {
        data,
        setData,
        progress,
        processing,
        cancel,
        post,
        reset,
        errors
    } = useForm({
        is_anonymous: false,
        nama_pelapor: '',
        nik: '',
        email: '',
        no_telp: '',
        kategori: '',
        judul: '',
        lokasi: '',
        isi_pengaduan: '',
        bukti_foto: null,
    });
    const [berhasil, setBerhasil] = useState(null);
    const submit = _ => post(
        route('add.pengaduan'),
        {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: page => {
                const { status, message, pengaduan } = page.props.flash;
                if (status) {
                    // modal tetap terbuka untuk menampilkan nomor tiket
                    setBerhasil({ ...pengaduan, title: message });
                    reset();
                } else {
                    Alert.alertError(message);
                }
            }
        }
    );
    return { data, setData, progress, processing, cancel, errors, submit, berhasil }
}
export default useAddPengaduan;
