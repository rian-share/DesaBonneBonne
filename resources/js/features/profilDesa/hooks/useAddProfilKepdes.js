import { useForm, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
import { useEffect } from "react";

export const useAddProfilKepdes = (setUrlKepdes, setIsUpdate) => {
    const value = usePage().props;
    const { data, setData, errors, processing, post, reset } = useForm({
        'key': 'profil-kepdes',
        'foto_kepdes': null,
        'nama_kepdes': value.profil_kepdes?.nama_kepdes || null,
        'kata_sambutan': value.profil_kepdes?.kata_sambutan || null,
    });

    useEffect(() => {
        setData((old) => ({
            ...old,
            nama_kepdes: value.profil_kepdes?.nama_kepdes,
            kata_sambutan: value.profil_kepdes?.kata_sambutan
        }))
    }, [value?.profil_kepdes]);

    useEffect(() => {
        data.nama_kepdes != value.profil_kepdes?.nama_kepdes || data.kata_sambutan != value.profil_kepdes?.kata_sambutan || data.foto_kepdes ? setIsUpdate(true) : setIsUpdate(false)
    }, [data.kata_sambutan, data.nama_kepdes,data.foto_kepdes]);

    const submitData = (e) => {
        e.preventDefault();
        post(route('admin.addProfilKepdes'), {
            forceFormData: true,
            preserveScroll: true,
            // partial reload agar <Deferred> di ProfilBeranda tidak kembali ke skeleton
            only: ['profil_kepdes', 'flash'],
            onSuccess: (page) => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message);
                } else {
                    Alert.alertError(message)
                };
                reset();
                setUrlKepdes(null);
            }
        })
    }
    return { data, setData, errors, processing, submitData }
}
