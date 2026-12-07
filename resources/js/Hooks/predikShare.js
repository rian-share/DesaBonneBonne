import { useDeferredValue, useMemo } from "react";
const usePredikShare = (valuePredik = [], input) => {
    const inputDeffered = useDeferredValue(input);
    const dataPredik = useMemo(() => {
        const value = !!inputDeffered ? valuePredik?.filter(v => v.nik.toLowerCase().includes(inputDeffered.toLowerCase())).
        map(value => value.nik) : []
        return value
    }, [inputDeffered]);
    return dataPredik;
}
export default usePredikShare;