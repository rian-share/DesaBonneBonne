import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";

export const useAddBaganDesa = (key, setPreview) => {
    const { data, setData, post, processing, errors, reset } = useForm({
        key,
        image: null,
    });

    const submitData = (e) => {
        e.preventDefault();
        post(route('admin.addImgProfile'), {
            forceFormData: true,
            preserveScroll: true,
            only: ['bagan_desa', 'flash'],
            onSuccess: (page) => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message);
                    reset('image');
                    setPreview(null);
                } else {
                    Alert.alertError(message);
                }
            },
        });
    };

    return { data, setData, processing, errors, submitData };
};
