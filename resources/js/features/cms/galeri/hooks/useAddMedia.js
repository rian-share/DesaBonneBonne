import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../../utils/alertRequest";

export const GALERI_PROPS = ['galeri', 'statistik_galeri'];

const useAddMedia = (setIsOpenForm, value) => {
    const {
        data,
        setData,
        progress,
        processing,
        cancel,
        post,
        reset,
        errors
    } = useForm({
        judul: value?.judul ?? '',
        kategori: value?.kategori ?? 'Kegiatan',
        tipe: value?.tipe ?? 'Foto',
        tautan_berkas: value?.tautan_berkas ?? '',
        deskripsi: value?.deskripsi ?? ''
    });
    const submit = _ => post(
        route('admin.addMedia', value?.id),
        {
            forceFormData: true,
            preserveScroll: true,
            only: [...GALERI_PROPS, 'flash'],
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
    return { data, setData, progress, processing, cancel, errors, submit }
}
export default useAddMedia;
