import { router } from "@inertiajs/react";
import { route as link } from "ziggy-js";
import Alert from "../../../utils/alertRequest";
export const accParaf = (id, user, setLoading, setIsOpen) => {
    router.put(link('admin.penyuratan.paraf.dokumen'), {
        id: id,
        user: user
    }, {
        onBefore: _ => {setLoading(true)},
        onSuccess: page => {
            const { status, message } = page.props.flash;
            if (status) {
                Alert.alertSuccess(message);
                setIsOpen(null);
            } else {
                Alert.alertError(message)
            }
        },
        onError: errors => Alert.alertError(errors),
        onFinish: _ => {setLoading(false)},
        only: ['data_pengajuan', 'flash']
    })
}

export const ttdKades = (id, setLoading, setIsOpen) => {
    router.put(link('admin.penyuratan.ttd.kades', id), {}, {
        onBefore: _ => {setLoading(true)},
        onSuccess: page => {
            const { status, message } = page.props.flash;
            if (status) {
                Alert.alertSuccess(message);
                setIsOpen(null);
            } else {
                Alert.alertError(message)
            }
        },
        onError: errors => Alert.alertError(errors),
        onFinish: _ => {setLoading(false)},
        only: ['data_pengajuan', 'flash']
    })
}