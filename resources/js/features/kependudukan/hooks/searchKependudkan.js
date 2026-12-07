import { useForm } from "@inertiajs/react";
import { route } from "ziggy-js";
const useSearchKependudukan = () => {
    const { data, processing, setData, get } = useForm({
        search: ''
    })
    const submitData = (e) => {
        e.preventDefault();
        get(route(route().current(), {
            search: data.search
        }), {
            preserveState:true,
            preserveScroll:true,
            only: ['flash', 'kependudukan', 'allKependudukan']
        })
    }
    return { data, processing, setData, submitData }
}
export default useSearchKependudukan;