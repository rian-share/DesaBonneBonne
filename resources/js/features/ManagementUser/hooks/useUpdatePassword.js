import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
const useUpdatePassword = (setIsOpenForm, value) => {
    const { data, setData, errors, processing, put, reset } = useForm({
        password_lama: '',
        password_baru: ''
    });

    const submit = e => {
        e.preventDefault();
        put(route('admin.update.aparatur.user',{id: value?.id || null}), {
            onSuccess: page => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message);
                    reset();
                    setIsOpenForm(false)
                } else {
                    Alert.alertError(message);
                }
            },
            only: ['users', 'flash']
        })
    }
    return { data, setData, errors, processing, submit }
}
export default useUpdatePassword;