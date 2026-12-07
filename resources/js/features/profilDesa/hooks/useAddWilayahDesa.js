import { useForm, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
import { useEffect } from "react";
import Alert from "../../../utils/alertRequest";

export const useAddWilayahDesa = () => {
    const { wilayah_desa } = usePage().props;
    const { data, setData, setDefaults, isDirty, processing, errors, post } = useForm({
        luas_wilayah: '',
        utara: '',
        timur: '',
        selatan: '',
        barat: '',
    });

    // isi form dari database (prop deferred) dan jadikan acuan isDirty
    useEffect(() => {
        if (!wilayah_desa) return;
        setData(wilayah_desa);
        setDefaults(wilayah_desa);
    }, [wilayah_desa]);

    const submitData = (e) => {
        e.preventDefault();
        post(route('admin.addWilayahDesa'), {
            preserveScroll: true,
            only: ['wilayah_desa', 'flash'],
            onSuccess: (page) => {
                const { status, message } = page.props.flash;
                status ? Alert.alertSuccess(message) : Alert.alertError(message);
            },
        });
    };

    return { data, setData, isDirty, processing, errors, submitData };
};
