import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../../utils/alertRequest";

export const ARTIKEL_PROPS = ['artikel', 'statistik_artikel', 'kategori_artikel'];

const useFormArtikel = (setIsOpenForm, value) => {
    const { data, setData, post, processing, errors } = useForm({
        judul: value?.judul ?? '',
        kategori: value?.kategori ?? '',
        isi_konten: value?.isi_konten ?? '',
        status: value?.status ?? 'Draf',
        gambar_utama: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.artikel.save', value?.id), {
            forceFormData: true,
            preserveScroll: true,
            only: [...ARTIKEL_PROPS, 'flash'],
            onSuccess: (page) => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message);
                    setIsOpenForm(false);
                } else {
                    Alert.alertError(message);
                }
            },
        });
    };

    return { data, setData, processing, errors, submit };
};
export default useFormArtikel;
