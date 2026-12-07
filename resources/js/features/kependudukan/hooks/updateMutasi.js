import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
const useUpdateMutasi = (setIsModalOpen) => {
    const { put, processing, setData, data, reset, errors } = useForm({
        status_mutasi: '',
        nik: '',
        alasan: ''
    });
    const submitData = (e) => {
        e.preventDefault();
        put(route('admin.update.mutasi'), {
            onSuccess: (page) => {
                const { status, message } = page.props?.flash;
                if (status) {
                    Alert.alertSuccess(message)
                    setIsModalOpen(false);
                    reset();
                } else {
                    Alert.alertError(message)
                }
            },
            only: ['flash', 'kependudukan', 'allKependudukan']
        })
    }
    return { processing, data, setData, errors, submitData }
}
export default useUpdateMutasi;