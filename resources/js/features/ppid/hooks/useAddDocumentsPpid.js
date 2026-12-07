import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
import { useEffect } from "react";
const useAddDocumentsPpid = (setIsOpenForm, value = undefined, ppid_subKegori = [], setIsUpdate) => {
    const {
        data,
        setData,
        post,
        errors,
        reset,
        cancel,
        processing,
        progress,
    } = useForm({
        file_name: '',
        ppid_sub_kategori_id: '',
        labelSubKategori: '',
        nama_dokumen: '',
        file_path: '',
        file_size: '',
        tanggal_terbit: '',
        is_published: false
    });

    useEffect(
        _ => {
            if (value) {
                const label = ppid_subKegori.find(v => v.id === value.ppid_sub_kategori_id);
                setData(_ => ({
                    file_name: value.nama_dokumen,
                    file_size: value.file_size,
                    file_path: value.file_path,
                    nama_dokumen: value.nama_dokumen,
                    is_published: value.is_published,
                    labelSubKategori: `${label.nama_sub_kategori} (${label.kategori_ppid})`,
                    ppid_sub_kategori_id: label.id,
                    tanggal_terbit: value.tanggal_terbit,
                }))
            }
        }, [value]
    );

    useEffect(
        _ => {
            if (value) {
                const status = Object.keys(data).filter(
                    v => v !== 'file_name' && v !== 'labelSubKategori'
                ).some(v => {
                    console.log(v)
                    return data[v] !== value[v]
                })
                status ? setIsUpdate(false) : setIsUpdate(true);
            }
        },[data]
    )

    const submit = _ => post(
        route('admin.add.documents.ppid',{
            id: value?.id || null
        }),
        {
            onSuccess: page => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message)
                    reset();
                    setIsOpenForm(false)
                } else {
                    Alert.alertError(message);
                }
            },
            only: ['ppid_subKegori', 'flash']
        }
    )
    return { data, setData, cancel, processing, progress, errors, submit }
}
export default useAddDocumentsPpid;