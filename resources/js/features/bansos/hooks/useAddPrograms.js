import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
const useAddPrograms = (setIsOpenForm) => {
    const { data, setData, processing, errors, post, reset } = useForm({
        nama_program: '',
        sumber_dana: 'APBDes',
        tahun: new Date().getFullYear(),
        kuota: ''
    });

    const submitData = (e) => {
        e.preventDefault();
        post(route('admin.add.programs'), {
            onSuccess: (page) => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message)
                    setIsOpenForm({})
                    reset()
                } else {
                    Alert.alertError(message)
                }
            },
            only:['programs', 'penerima_bansos', 'allPenerimaBansos', 'flash']
        })
    }
    return { data, setData, processing, errors, submitData }
}
export default useAddPrograms;