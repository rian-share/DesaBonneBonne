import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
import { useEffect } from "react";
import { ROLE_OPTIONS } from "../utils/helperManagement";
const useAddAparaturUser = (setIsOpenForm, value, setIsUpdate) => {
    const { data, setData, errors, processing, post, reset } = useForm({
        nama_operator: '',
        jabatan: '',
        labelRole: '',
        role: '',
        nip_nipd: '',
        username: '',
        email: '',
        no_hp: '',
        password: '',
        is_active: false,
        foto_profil: '',
    });

    useEffect(
        _ => {
            if (value?.id) {
                const label = ROLE_OPTIONS.find(v => v.value === value.role).label;
                setData(_ => ({
                    email: value.email,
                    foto_profil: value.foto_profil,
                    is_active: value.is_active,
                    jabatan: value.jabatan,
                    username: value.username,
                    nama_operator: value.nama_operator,
                    nip_nipd: value.nip_nipd,
                    no_hp: value.no_hp,
                    role: value.role,
                    labelRole: label
                }))
            }
        }, [value]
    )

    useEffect(
        _ => {
            if (value?.id) {
                const status = Object.keys(data).filter(
                    v => v !== 'labelRole'
                ).some(v => data[v] !== value[v]);
                status ? setIsUpdate(false) : setIsUpdate(true);
            }
        }, [data]
    )

    const submit = _ => post(
        route('admin.add.aparatur.user', { id: value?.id || null }),
        {
            onSuccess: page => {
                const { status, message } = page.props.flash
                if (status) {
                    Alert.alertSuccess(message);
                    reset();
                    setIsOpenForm(false);
                } else {
                    Alert.alertError(message);
                }
            },
            only: ['users', 'flash']
        }
    )

    return { data, setData, errors, processing, submit }
}
export default useAddAparaturUser;