import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
const useLogin = () => {
    const {
        data,
        setData,
        post,
        errors,
        processing,
    } = useForm({
        nip_nipd: '',
        email: '',
        password: '',
        remember: false
    });

    const submit = _ => post(route('login.aparatur.user'), {
            onSuccess: page => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message)
                } else {
                    Alert.alertError(message)
                }
            }
        })

    return { data, setData, submit, errors, processing }
}
export default useLogin;