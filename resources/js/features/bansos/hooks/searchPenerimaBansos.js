import { useForm } from "@inertiajs/react"
import { route } from "ziggy-js";
const useSearchPenerimaBansos = (setIsLoading) => {
    const { data, setData, get } = useForm({
        search_penerima_bansos: ''
    });

    const subMit = (e) => {
        e.preventDefault();
        get(route(route().current(), data.search_penerima_bansos), {
            preserveState: true,
            replace: true,
            onBefore: _ => setIsLoading(true),
            onFinish: _ => setIsLoading(false),
            only:['programs', 'penerima_bansos', 'allPenerimaBansos', 'flash']
        })
    }

    return { data, setData, subMit }
}
export default useSearchPenerimaBansos