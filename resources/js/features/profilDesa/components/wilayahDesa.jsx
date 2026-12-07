import { Map as MapIcon } from "lucide-react";
import LoadingSubmit from "../../../components/loadingSubmit";
import ErrorLabels from "../../../components/errorLabels";
import { useAddWilayahDesa } from "../hooks/useAddWilayahDesa";

const inputClass = "w-full px-3 py-2.5 rounded-xl bg-bg border border-stone-200/80 text-sm text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition disabled:text-stone-400";
const labelClass = "block text-[11px] font-bold uppercase tracking-wider text-stone-500";

const BATAS = [
    { id: 'utara', label: 'Batas Utara' },
    { id: 'timur', label: 'Batas Timur' },
    { id: 'selatan', label: 'Batas Selatan' },
    { id: 'barat', label: 'Batas Barat' },
];

// ditampilkan di halaman publik /profil bagian Peta Lokasi
const WilayahDesa = () => {
    const { data, setData, isDirty, processing, errors, submitData } = useAddWilayahDesa();
    return (
        <div className="md:col-span-2 lg:col-span-3 bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary grid place-items-center shrink-0">
                    <MapIcon className="w-4 h-4" />
                </div>
                <div>
                    <h3 className="font-extrabold text-stone-800 text-sm sm:text-base">Wilayah Desa</h3>
                    <p className="text-xs text-stone-500 mt-0.5">Luas dan batas wilayah, tampil di halaman Profil Desa</p>
                </div>
            </div>

            <form className="flex flex-col gap-4" onSubmit={submitData}>
                <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {processing && <LoadingSubmit />}
                    <div className="space-y-1.5">
                        <label htmlFor="luas_wilayah" className={labelClass}>Luas Wilayah (ha)</label>
                        <input
                            id="luas_wilayah"
                            type="number"
                            min="0"
                            step="0.01"
                            value={data.luas_wilayah ?? ''}
                            onChange={(e) => setData('luas_wilayah', e.target.value)}
                            disabled={processing}
                            placeholder="1250"
                            className={inputClass}
                        />
                        {errors.luas_wilayah && <ErrorLabels error={errors.luas_wilayah} />}
                    </div>
                    {BATAS.map(({ id, label }) => (
                        <div key={id} className="space-y-1.5">
                            <label htmlFor={id} className={labelClass}>{label}</label>
                            <input
                                id={id}
                                type="text"
                                value={data[id] ?? ''}
                                onChange={(e) => setData(id, e.target.value)}
                                disabled={processing}
                                placeholder="Desa ..."
                                className={inputClass}
                            />
                            {errors[id] && <ErrorLabels error={errors[id]} />}
                        </div>
                    ))}
                </div>

                <button
                    type="submit"
                    disabled={!isDirty || processing}
                    className="w-full sm:w-auto sm:self-end px-6 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold transition cursor-pointer shadow-2xs disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Simpan Wilayah Desa
                </button>
            </form>
        </div>
    );
};
export default WilayahDesa;
