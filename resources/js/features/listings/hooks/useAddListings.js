import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
import { useEffect } from "react";
const useAddListings = (setShowForm, value, setIsUpdate) => {
    const { data, post, setData, processing, reset, errors } = useForm({
        kategori_name: '',
        kategori: '',
        nama_listing: '',
        deskripsi: '',
        alamat_lengkap: '',
        latitude: '',
        longitude: '',
        kontak_pemilik: '',
        jam_operasional: '',
        rentang_harga: '',
        foto: null,
        status_aktif: false
    });

    useEffect(
        _ => {
            if (value) {
                const status = Object.keys(data).some(key => {
                    console.log(key)
                    const l = data[key] != value[key];
                    console.log(l);
                    return l
                });
                setIsUpdate(status);
            }
        }, [data, value]
    )

    const submit = _ => post(route('admin.add.listings',{id:value.id ?? null}), {
        onSuccess: page => {
            const { status, message } = page.props?.flash;
            if (status) {
                Alert.alertSuccess(message);
                reset();
                setShowForm(false)
            }
            else {
                Alert.alertError(message)
            }
        },
        only: ['listings', 'kategori', 'flash']

    })


    return { data, setData, submit, errors, processing }
}
export default useAddListings