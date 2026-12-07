import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
const useKirimEmailPengaduan = () => {
    const { put, processing } = useForm();
    const submit = id => put(
        route('admin.kirim.email.pengaduan', id),
        {
            preserveScroll: true,
            only: ['data_pengaduan', 'flash'],
            onSuccess: page => {
                const { status, message } = page.props.flash;
                status ? Alert.alertSuccess(message) : Alert.alertError(message);
            }
        }
    );
    return { submit, processing }
}
export default useKirimEmailPengaduan;
