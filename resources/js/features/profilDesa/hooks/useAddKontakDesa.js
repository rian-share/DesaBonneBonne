import { useForm, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
import { useEffect } from "react";
import Alert from "../../../utils/alertRequest";

export const useAddKontakDesa = () => {
    const { kontak_desa } = usePage().props;
    const { data, setData, setDefaults, isDirty, processing, errors, post } = useForm({
        alamat: '',
        email: '',
        telepon: '',
    });

    // isi form dari database (prop deferred) dan jadikan acuan isDirty
    useEffect(() => {
        if (!kontak_desa) return;
        setData(kontak_desa);
        setDefaults(kontak_desa);
    }, [kontak_desa]);

    const submitData = (e) => {
        e.preventDefault();
        post(route('admin.addKontakDesa'), {
            preserveScroll: true,
            only: ['kontak_desa', 'flash'],
            onSuccess: (page) => {
                const { status, message } = page.props.flash;
                status ? Alert.alertSuccess(message) : Alert.alertError(message);
            },
        });
    };

    return { data, setData, isDirty, processing, errors, submitData };
};
