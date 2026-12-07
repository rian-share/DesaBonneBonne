import { Clock } from "lucide-react";
import LoadingSubmit from "../../../components/loadingSubmit";
import ErrorLabels from "../../../components/errorLabels";
import { useAddJamPelayanan } from "../hooks/useAddJamPelayanan";

// hari dibuat tetap agar tidak membingungkan perangkat desa
const HARI = [
    { key: 'senin_kamis', label: 'Senin - Kamis', placeholder: '08:00 - 15:30 WITA' },
    { key: 'jumat', label: 'Jumat', placeholder: '08:00 - 11:30 WITA' },
    { key: 'sabtu_minggu', label: 'Sabtu - Minggu', placeholder: 'Tutup' },
];

const JamPelayanan = () => {
    const { data, setData, isDirty, processing, errors, submitData } = useAddJamPelayanan();
    return (
        <div className="bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary grid place-items-center shrink-0">
                    <Clock className="w-4 h-4" />
                </div>
                <div>
                    <h3 className="font-extrabold text-stone-800 text-sm sm:text-base">Jam Pelayanan</h3>
                    <p className="text-xs text-stone-500 mt-0.5">Isi jam buka kantor desa. Tulis "Tutup" untuk hari libur</p>
                </div>
            </div>

            <form className="flex-1 flex flex-col gap-4" onSubmit={submitData}>
                <div className="relative space-y-4">
                    {processing && <LoadingSubmit />}
                    {HARI.map(({ key, label, placeholder }) => (
                        <div key={key} className="space-y-1.5">
                            <label htmlFor={key} className="block text-[11px] font-bold uppercase tracking-wider text-stone-500">{label}</label>
                            <input
                                id={key}
                                type="text"
                                value={data[key] ?? ''}
                                onChange={(e) => setData(key, e.target.value)}
                                disabled={processing}
                                placeholder={placeholder}
                                className="w-full px-3 py-2.5 rounded-xl bg-bg border border-stone-200/80 text-sm text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition disabled:text-stone-400"
                            />
                            {errors[key] && <ErrorLabels error={errors[key]} />}
                        </div>
                    ))}
                </div>

                <button
                    type="submit"
                    disabled={!isDirty || processing}
                    className="mt-auto w-full px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold transition cursor-pointer shadow-2xs disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Simpan Jam Pelayanan
                </button>
            </form>
        </div>
    );
};
export default JamPelayanan;
