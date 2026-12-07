import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
import { useEffect } from "react";
const useAddKelompok = (setShowForm, value, setIsUpdate) => {
    const tahun_sekarang = new Date().getFullYear();
    const tahun_sebelumnya = Array.from(
        { length: 3 },
        (_, i) => tahun_sekarang - i
    );
    const { data, setData, post, processing, errors, reset } = useForm({
        nama_kelompok: '',
        jenis: '',
        tahun_anggaran: tahun_sekarang,
    });

    useEffect(
        _ => {
            if (value?.id) {
                setData(_ => ({
                    jenis: value.jenis,
                    nama_kelompok: value.nama_kelompok,
                    tahun_anggaran: value.tahun_anggaran
                }));
            }
        }
        , [value])
    useEffect(
        _ => {
            if (value?.id) {
                const status = Object.keys(data).some(
                    v => data[v] !== value[v]
                )
                status ? setIsUpdate(false) : setIsUpdate(true);
            }
        }, [data, value]
    )

    const submit = e => {
        e.preventDefault();
        post(route('admin.add.kelompok.apbs', {
            id: value?.id ?? null
        }), {
            onSuccess: page => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message);
                    setShowForm(false);
                    reset();
                } else {
                    Alert.alertError(message);
                }

            },
            only: ['apbsKelompok', 'flash']
        })
    }
    return { data, setData, processing, errors, submit, tahun_sebelumnya };
};
export default useAddKelompok;