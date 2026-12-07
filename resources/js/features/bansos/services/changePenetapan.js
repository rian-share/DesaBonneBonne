import { router } from "@inertiajs/react";
import { route as link } from "ziggy-js";
const changePenetapan = (value, id, setLoadingBefore, setLoadingSuccess) => {
    router.post(link('admin.change.penetapan'), { penetapan: value, id: id }, {
        preserveScroll: true,
        onBefore: setLoadingBefore,
        onSuccess: setLoadingSuccess,
        only:['programs', 'penerima_bansos', 'allPenerimaBansos', 'flash']
    });
}
export default changePenetapan;