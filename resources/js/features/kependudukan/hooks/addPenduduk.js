import Alert from "../../../utils/alertRequest";
import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import { useEffect } from "react";
const useAddPenduduk = (setIsModalOpen, value, setIsUpdate) => {
    const { data, setData, errors, reset, processing, post } = useForm({
        nik: '',
        no_kk: '',
        nama_lengkap: '',
        jenis_kelamin: '',
        status_pernikahan: '',
        agama: '',
        tempat_lahir: '',
        tanggal_lahir: '',
        pekerjaan: '',
        rt_rw: '',
        status_penduduk: 'Tetap',
        status_mutasi: 'Ada',
        alamat: '',
        dusun:'Bonne-Bonne'
    });

    useEffect(() => {
        if (typeof setIsUpdate !== 'function') return;

        if (value) {
            const hasChanged = Object.keys(data).some(
                (key) => String(data[key] ?? '') !== String(value[key] ?? '')
            );
            hasChanged ? setIsUpdate(false) : setIsUpdate(true);
        }
    }, [data, value]);

    const submitData = _ => {
        post(route('admin.add.kependudukan', { id: value?.id || null }), {
            onSuccess: (page) => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message);
                    setIsModalOpen(false)
                    reset();
                } else {
                    Alert.alertError(message);
                }
            },
            only: ['flash', 'kependudukan', 'allKependudukan']
        });
    }

    return { submitData, data, setData, errors, processing }
}
export default useAddPenduduk;