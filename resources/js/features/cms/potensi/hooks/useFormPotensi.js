import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../../utils/alertRequest";

export const POTENSI_PROPS = ['potensi'];
// harus sama dengan enum kategori di tabel potensi_desa & validasi DashboardAdmin::savePotensi
export const KATEGORI_POTENSI = ['Pertanian', 'Perkebunan', 'Peternakan', 'Perikanan', 'UMKM', 'Wisata'];

const useFormPotensi = (setIsOpenForm, value) => {
    const { data, setData, post, processing, errors } = useForm({
        judul: value?.judul ?? '',
        kategori: value?.kategori ?? '',
        ringkasan: value?.ringkasan ?? '',
        isi_konten: value?.isi_konten ?? '',
        is_aktif: value?.is_aktif ?? true,
        gambar: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.potensi.save', value?.id), {
            forceFormData: true,
            preserveScroll: true,
            only: [...POTENSI_PROPS, 'flash'],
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
export default useFormPotensi;
