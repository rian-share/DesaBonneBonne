import { useForm, usePage } from '@inertiajs/react';
import { route } from 'ziggy-js';
import Alert from '../../../utils/alertRequest';
import { rataRata } from '../utils/sdgsDesa';

const useFormSdgsDesa = (setIsOpenForm, value) => {
    const { tujuan = {} } = usePage().props;

    const { data, setData, post, processing, errors, isDirty } = useForm({
        tahun: value?.tahun ?? new Date().getFullYear(),
        tanggal_pemutakhiran: value?.tanggal_pemutakhiran ?? '',
        skor_total: value?.skor_total ?? '',
        // { nomor_tujuan: skor } untuk ke-18 tujuan
        skor: Object.fromEntries(Object.keys(tujuan).map((no) => [no, value?.skor?.[no] ?? ''])),
    });

    const jumlahTujuan = Object.keys(data.skor).length;
    const terisi = Object.values(data.skor).filter((v) => v !== '' && v !== null).length;

    const setSkor = (no, skor) => setData('skor', { ...data.skor, [no]: skor });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.sdgs.desa.save', value?.id), {
            preserveScroll: true,
            only: ['sdgsDesa', 'flash'],
            onSuccess: (page) => {
                const { status: berhasil, message } = page.props.flash ?? {};
                if (berhasil) {
                    Alert.alertSuccess(message);
                    setIsOpenForm(false);
                } else {
                    Alert.alertError(message);
                }
            },
        });
    };

    return { data, setData, setSkor, tujuan, rataRata: rataRata(data.skor), terisi, jumlahTujuan, processing, errors, isDirty, submit };
};

export default useFormSdgsDesa;
