import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
const useAddPermintaanSurat = (jenisSuratOptions) => {
    const {
        data,
        setData,
        cancel,
        progress,
        processing,
        errors,
        post,
        reset
    } = useForm({
        jenis_surat_id: jenisSuratOptions.id,
        nomor_surat_id: jenisSuratOptions.kode_surat,
        hubungan_pemohon: 'Diri_Sendiri',
        nik_perwakilan: '',
        nik_warga: '',
        email: '',
        no_hp: '',
        metode_pengambilan: 'Softfile_Email',
        dokumen_syarat_json: [],
        form_data_json:''
    })
    const submit = _ => post(
        route('add.permintaan.surat'), {
        onBefore: _ => console.log(data.dokumen_syarat_json),
        onSuccess: page => {
            const { status, message } = page.props.flash;
            if (status) {
                reset();
            } else {
                Alert.alertError(message)
            }
            console.log(status);
        },
        onError: error => {
            console.log(error)
        }
    }
    )
    return { data, setData, cancel, progress, processing, errors, submit }
}
export default useAddPermintaanSurat;