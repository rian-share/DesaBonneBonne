import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
const useTtdDelegasi = (setIsOpenForm, user,id) => {
    const {
        data,
        setData,
        put,
        processing,
        errors,
        reset,
    } = useForm({
        opsi_pengesahan: 'Atas_Nama',
        id_penandatangan: user.id,
        alasan_delegasi:'',
        jabatan: user.jabatan,
        tanda_tangan:user.tanda_tangan_path
    });

    const submit = e => {
        e.preventDefault();
        put(route('admin.penyuratan.ttd.delegasi', {pengajuanSurat:id}),{
            onSuccess: page => {
                const {status, message} = page.props.flash;
                if(status){
                    Alert.alertSuccess(message);
                    reset();
                    setIsOpenForm(false);
                }else{
                    Alert.alertError(message);
                }
            },
            only:['flash','data_pengajuan']
        })
    }
    return {data, setData, submit, processing, errors}
}
export default useTtdDelegasi;