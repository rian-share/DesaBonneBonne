import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
import { useEffect } from "react";

export const useAddVisiMisi = (setIsUpdate, visi, misi) => {
    const { data, post, setData, processing, errors, reset } = useForm({
        key: 'visi-misi',
        visi: null,
        misidesa: [
            {
                misi: ''
            }
        ]
    });
    useEffect(() => {
    data.visi && ( _ => {
        const visiIsUpdate = data.visi  !==  visi ? true : false;
        const misiIsUpdate = data.misidesa.some((v,i) => v.misi !== misi[i]?.misi ? true : false );
        (visiIsUpdate || misiIsUpdate) ? setIsUpdate(true) : setIsUpdate(false)
    })()
    }, [data.visi, data.misidesa,visi,misi])
    const submitData = (e) => {
        e.preventDefault()
        post(route('admin.addVisiMisi'), {
            forceFormData: true,
            preserveScroll: true,
            // partial reload agar <Deferred> di ProfilBeranda tidak kembali ke skeleton
            only: ['visi_misi', 'flash'],
            onSuccess: (page) => {
                const { status, message } = page.props.flash;
                status ? Alert.alertSuccess(message) : Alert.alertError(message)
            }
        })
    }
    return { data, setData, processing, errors, submitData }
}