import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";

export const useAddImgDasboard = (setUrlImg) => {
    const { data, errors, processing, reset, post, setData } = useForm({
        image: null,
        key: 'gambar-beranda',
    });

    const submitData = (e) => {
        e.preventDefault();
        console.log(` ini adalah ${data.image}`)
        post(route('admin.addImgProfile'), {
            forceFormData: true,
            preserveScroll: true,
            // partial reload agar <Deferred> di ProfilBeranda tidak kembali ke skeleton
            only: ['img', 'flash'],
            onSuccess: (page) => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message);
                } else {
                    Alert.alertError(message);
                }
                reset();
                setUrlImg(null);
            }
        })
    }

    return { data, errors, processing, reset, submitData, setData }
}
