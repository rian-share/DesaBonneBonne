import { useForm } from "@inertiajs/react";
import { useRef } from "react";
import { route } from "ziggy-js";

const useCariGaleri = () => {
    const query = new URLSearchParams(window.location.search);
    const { data, setData, get, transform, processing } = useForm({
        search_galeri: query.get('search_galeri') ?? '',
        tipe_galeri: query.get('tipe_galeri') ?? 'Semua',
    });
    const timer = useRef();

    // nilai dikirim eksplisit karena setData belum diterapkan saat get() dipanggil
    const cari = (nilai) => {
        // pertahankan query lain di URL (mis. filter artikel), reset ke halaman 1 galeri
        const params = Object.fromEntries(new URLSearchParams(window.location.search));
        delete params.page_galeri;
        transform(() => ({
            ...params,
            search_galeri: nilai.search_galeri || undefined,
            tipe_galeri: nilai.tipe_galeri === 'Semua' ? undefined : nilai.tipe_galeri,
        }));
        get(route('admin.cms'), {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            only: ['galeri'],
        });
    };

    const handleSearch = (e) => {
        const search_galeri = e.target.value;
        setData('search_galeri', search_galeri);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => cari({ ...data, search_galeri }), 400);
    };

    const handleTipe = (tipe_galeri) => {
        setData('tipe_galeri', tipe_galeri);
        clearTimeout(timer.current);
        cari({ ...data, tipe_galeri });
    };

    return { search: data.search_galeri, tipe: data.tipe_galeri, isLoading: processing, handleSearch, handleTipe };
};
export default useCariGaleri;
