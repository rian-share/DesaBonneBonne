import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
import { useEffect } from "react";
import { KATEGORI_OPTIONS } from "../utils/helperPpid";
import { object } from "framer-motion/client";
const useAddSubKategori = (setIsOpenForm, value = undefined, setIsUpdate) => {
    const { data, setData, post, errors, reset, processing } = useForm(
        {
            labelKategori: 'Informasi Berkala',
            kategori_ppid: 'Berkala',
            nama_sub_kategori: '',
            deskripsi: ''
        }
    )

    useEffect(
        _ => {
            if (value) {
                const label = KATEGORI_OPTIONS.find(v => v.value === value.kategori_ppid).label;
                setData(_ => ({
                    nama_sub_kategori: value.nama_sub_kategori,
                    deskripsi: value.deskripsi,
                    kategori_ppid: value.kategori_ppid,
                    labelKategori: label
                }))
            }
        }, [value]
    )

    useEffect(
        _ => {
            if (value) {
                const status = Object.keys(data).filter(
                    v => v !== 'labelKategori'
                ).some(
                    v => data[v] !== value[v]
                )
                status ? setIsUpdate(false) : setIsUpdate(true);
            }
        }, [data]
    )

    const submit = _ => post(route('admin.add.subKategori.ppid', {
        id: value?.id ?? null
    }), {
        onSuccess: page => {
            const { status, message } = page.props.flash;
            if (status) {
                Alert.alertSuccess(message);
                reset();
                setIsOpenForm(false);
            } else {
                Alert.alertError(message);
            }
        },
        only: ['ppid_subKegori', 'flash']
    })
    return { data, submit, setData, processing, errors }
}
export default useAddSubKategori