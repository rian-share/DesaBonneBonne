import { router } from "@inertiajs/react";
import { route as link } from "ziggy-js";
export const requestFilter = (partial, data, loadingBefore, loadingAfter) => {
    router.get(
        link(link().current()),
        {
            search: data
        },
        {
            onBefore: loadingBefore,
            onSuccess: loadingAfter,
            only: partial,
            preserveState: true,
            preserveScroll: true,
            replace: true
        }
    )
} 