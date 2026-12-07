import { useForm, usePage } from '@inertiajs/react';
import { route } from 'ziggy-js';
import Alert from '../../../utils/alertRequest';
import { cariStatus, hitungNilai } from '../utils/indeksDesa';

const useFormIndeksDesa = (setIsOpenForm, value) => {
    const { dimensi = [], status = [] } = usePage().props;
    const skorLama = new Map((value?.skor ?? []).map(s => [s.sub_dimensi_id, s.skor]));

    const { data, setData, post, processing, errors, isDirty } = useForm({
        tahun: value?.tahun ?? new Date().getFullYear(),
        tanggal_pemutakhiran: value?.tanggal_pemutakhiran ?? '',
        // { sub_dimensi_id: skor }; skor maks tidak dikirim karena backend memakai nilai resmi dari master
        skor: Object.fromEntries(dimensi.flatMap(d => d.sub_dimensi.map(s => [s.id, skorLama.get(s.id) ?? '']))),
    });

    const jumlahSub = Object.keys(data.skor).length;
    const terisi = Object.values(data.skor).filter(v => v !== '' && v !== null).length;
    const nilai = hitungNilai(data.skor, dimensi);

    const setSkor = (id, skor) => setData('skor', { ...data.skor, [id]: skor });

    const submit = e => {
        e.preventDefault();
        post(route('admin.indeks.desa.save', value?.id), {
            preserveScroll: true,
            only: ['indeksDesa', 'flash'],
            onSuccess: page => {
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

    return {
        data,
        setData,
        setSkor,
        dimensi,
        nilai,
        terisi,
        jumlahSub,
        // status hanya ditampilkan saat semua skor terisi, agar tidak menyesatkan
        statusPreview: terisi === jumlahSub ? cariStatus(nilai, status) : null,
        processing,
        errors,
        isDirty,
        submit,
    };
};

export default useFormIndeksDesa;
