import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
import { useEffect } from "react";
const useAddUsulanBansos = (setIsOpenForm, setIsUpdate, nik = '', idBansos = '', skor_kelayakan = '', alasan_usulan = '', id) => {
    const { reset, data, setData, processing, errors, post } = useForm({
        nik: null,
        bansos_program_id: null,
        skor_kelayakan: null,
        alasan_usulan: null
    });

    useEffect(_ => {
        const nikk = data.nik !== nik;
        const id_bansos = data.bansos_program_id !== idBansos;
        const skor = data.skor_kelayakan != skor_kelayakan;
        const alasan = data.alasan_usulan !== alasan_usulan;
        (nikk || id_bansos || skor || alasan) ? setIsUpdate(false) : setIsUpdate(true)
    }, [data.nik, data.alasan_usulan, data.bansos_program_id, data.skor_kelayakan]);

    const submitData = (e) => {
        e.preventDefault();
        post(route('admin.add.usulan', { id: id ?? null }), {
            onSuccess: (page) => {
                const { status, message } = page.props?.flash;
                if (status) {
                    Alert.alertSuccess(message);
                    setIsOpenForm({})
                    reset();
                } else {
                    Alert.alertError(message);
                }
            },
            only: ['programs', 'penerima_bansos', 'allPenerimaBansos', 'flash']
        })
    }
    return { setData, data, processing, submitData, errors }
}
export default useAddUsulanBansos;