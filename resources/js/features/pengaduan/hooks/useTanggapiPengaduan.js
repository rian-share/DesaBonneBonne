import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
const useTanggapiPengaduan = (setIsOpenForm, value) => {
    const {
        data,
        setData,
        processing,
        put,
        reset,
        errors
    } = useForm({
        status: value?.item?.status ?? 'Menunggu',
        tanggapan_admin: value?.item?.tanggapan_admin ?? '',
    });
    const submit = _ => put(
        route('admin.tanggapi.pengaduan', value.item.id),
        {
            preserveScroll: true,
            only: ['data_pengaduan', 'flash'],
            onSuccess: page => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message);
                    reset();
                    setIsOpenForm(false);
                } else {
                    Alert.alertError(message);
                }
            }
        }
    );
    return { data, setData, processing, errors, submit }
}
export default useTanggapiPengaduan;
