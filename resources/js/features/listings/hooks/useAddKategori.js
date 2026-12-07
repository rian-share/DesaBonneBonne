import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
import { useEffect } from "react";
const useAddKategori = (setShowForm, value = {}, setIsUpdate) => {
    const { data, setData, post, errors, processing, reset } = useForm(
        {
            kategori_palsu: '',
            nama_kategori: '',
            icon_marker: ''
        }
    );
    useEffect(
        _ => {
            if(value?.id){
                const isUpdate = Object.keys(data).filter(v => v !== 'kategori_palsu').some(v => data[v] !== value[v]);
                console.log(isUpdate)
                isUpdate ? setIsUpdate(false) : setIsUpdate(true);
            }
        },[data])
    const submit = _ => {
        post(route('admin.add.kategori.listings',{id:value.id || null}), {
            onSuccess: page => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message)
                } else {
                    Alert.alertError(message);
                }
                setShowForm(false);
                reset();
            },
            only: ['listings','kategori', 'flash']
        })
    }
    return { data, setData, errors, processing, submit }
}
export default useAddKategori