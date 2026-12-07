import { useForm } from "@inertiajs/react";
import Alert from "../../../utils/alertRequest";
import { route } from "ziggy-js";
import { useEffect } from "react";
const useAddDataPosyandu = (setIsOpenForm, value, setIsUpdate) => {
    const { data, setData, post, processing, errors, reset } = useForm({
        nik: '',
        tanggal_pemeriksaan: new Date().toISOString().split('T')[0],
        usia_bulan: '',
        berat_badan: '',
        tinggi_badan: '',
        lingkar_kepala: '',
        is_pmt: false,
        catatan_kesehatan: '',
    });

    useEffect(() => {
        const nik = data.nik !== value?.penduduk.nik;
        const tanggal = data.tanggal_pemeriksaan !== value?.tanggal_pemeriksaan;
        const usia_bulan = data.usia_bulan != value?.usia_bulan;
        const berat_badan = data.berat_badan !== value?.berat_badan;
        const tinggi_badan = data.tinggi_badan !== value?.tinggi_badan;
        const lingkar_kepala = data.lingkar_kepala !== value?.lingkar_kepala;
        const is_pmt = data.is_pmt !== value?.is_pmt;
        const catatan = data.catatan_kesehatan !== (value?.catatan_kesehatan ?? '');
        (nik || tanggal || usia_bulan || berat_badan || tinggi_badan || lingkar_kepala || is_pmt || catatan) ? setIsUpdate(false) : setIsUpdate(true)
    }, [data.nik, data.tanggal_pemeriksaan, data.usia_bulan, data.berat_badan, data.tinggi_badan, data.lingkar_kepala, data.is_pmt, data.catatan_kesehatan])

    const submitData = (e) => {
        e.preventDefault();
        post(route('admin.add.posyandu', { id: value?.id || null }), {
            onSuccess: (page) => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message);
                    reset();
                    setIsOpenForm(false);
                } else {
                    Alert.alertError(message);
                }
            },
            only: ['stunting', 'flash']
        })
    }

    return { data, setData, post, processing, errors, reset, submitData }
}
export default useAddDataPosyandu;