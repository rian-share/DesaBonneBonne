import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
import { useEffect } from "react";
const useAddRincian = (setShowForm, value, apbsKelompok = [], setIsUpdate) => {
    const { data, setData, processing, post, reset, errors } = useForm({
        nama_kelompok: '',
        kelompok_id: '',
        uraian: '',
        anggaran: '',
        is_published: true,
    });

    useEffect(
        _ => {

            if (value?.id) {
                const nama_kelompok = apbsKelompok.filter(
                    v => v.id === value.kelompok_id
                ).map(
                    v => v.nama_kelompok
                )
                setData(_ => ({
                    nama_kelompok: nama_kelompok[0],
                    kelompok_id: value.kelompok_id,
                    anggaran: value.anggaran,
                    is_published: value.is_published,
                    uraian: value.uraian
                }))
            }
        },[value]
    )


    useEffect(
        _ => {
            if(value?.id){
              const status =  Object.keys(data).filter(
                v => {
                    console.log(v)
                  return  v !== 'nama_kelompok'
                }
              ).some(v => data[v] !== value[v])
              status ? setIsUpdate(false) : setIsUpdate(true);
            }
        },[data]
    )

    const submit = e => {
        e.preventDefault();
        post(route('admin.add.uraian.apbs', {id: value?.id || null}), {
            onSuccess: page => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message);
                    reset();
                    setShowForm(false)
                } else {
                    Alert.alertError(message);
                }
            },
            only: ['apbsKelompok', 'flash']
        })
    }
    return { data, setData, processing, submit, errors }
}
export default useAddRincian