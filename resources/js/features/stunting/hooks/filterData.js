import { router } from "@inertiajs/react";
import { useState } from "react";
import { route } from "ziggy-js";
const useFilterData = () => {
    const [search, setSearch] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const submitData = (value) => {
        router.get(route(route().current()),{searchPosyandu:value || search },{
            preserveState:true,
            replace:true,
            preserveScroll:true,
            onBefore: () => setIsLoading(true),
            onSuccess: () => setIsLoading(false),
            onError: (errors) => {
                console.log(errors)
                setIsLoading(false)
            },
            onCancel: () => setIsLoading(false)
        })
    }

    return {search, setSearch, isLoading, submitData}
}
export default useFilterData;