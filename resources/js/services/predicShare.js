
import { router } from "@inertiajs/react";
import { route as link } from "ziggy-js";
const requestPredikShare = (setData, routeName, data) => {
    router.post(link(routeName), { search: data }, {
        onBefore: () => console.log(data),
        onSuccess: setData,
        preserveState:true,
        only:['stunting']
    })
}
export default requestPredikShare;