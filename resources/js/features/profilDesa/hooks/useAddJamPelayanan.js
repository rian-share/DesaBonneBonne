import { useForm, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
import { useEffect } from "react";
import Alert from "../../../utils/alertRequest";

export const useAddJamPelayanan = () => {
    const { jam_pelayanan } = usePage().props;
    const { data, setData, setDefaults, isDirty, processing, errors, post } = useForm({
        senin_kamis: '',
        jumat: '',
        sabtu_minggu: '',
    });

    // isi form dari database (prop deferred) dan jadikan acuan isDirty
    useEffect(() => {
        if (!jam_pelayanan) return;
        setData(jam_pelayanan);
        setDefaults(jam_pelayanan);
    }, [jam_pelayanan]);

    const submitData = (e) => {
        e.preventDefault();
        post(route('admin.addJamPelayanan'), {
            preserveScroll: true,
            only: ['jam_pelayanan', 'flash'],
            onSuccess: (page) => {
                const { status, message } = page.props.flash;
                status ? Alert.alertSuccess(message) : Alert.alertError(message);
            },
        });
    };

    return { data, setData, isDirty, processing, errors, submitData };
};
