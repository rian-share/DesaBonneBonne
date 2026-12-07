import { Phone } from "lucide-react";
import LoadingSubmit from "../../../components/loadingSubmit";
import ErrorLabels from "../../../components/errorLabels";
import { useAddKontakDesa } from "../hooks/useAddKontakDesa";

const inputClass = "w-full px-3 py-2.5 rounded-xl bg-bg border border-stone-200/80 text-sm text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition disabled:text-stone-400";
const labelClass = "block text-[11px] font-bold uppercase tracking-wider text-stone-500";

const KontakDesa = () => {
    const { data, setData, isDirty, processing, errors, submitData } = useAddKontakDesa();
    return (
        <div className="bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary grid place-items-center shrink-0">
                    <Phone className="w-4 h-4" />
                </div>
                <div>
                    <h3 className="font-extrabold text-stone-800 text-sm sm:text-base">Kontak Kantor Desa</h3>
                    <p className="text-xs text-stone-500 mt-0.5">Alamat, email, dan nomor telepon kantor desa</p>
                </div>
            </div>

            <form className="flex-1 flex flex-col gap-4" onSubmit={submitData}>
                <div className="relative space-y-4">
                    {processing && <LoadingSubmit />}
                    <div className="space-y-1.5">
                        <label htmlFor="alamat" className={labelClass}>Alamat Kantor</label>
                        <textarea
                            id="alamat"
                            rows={2}
                            value={data.alamat ?? ''}
                            onChange={(e) => setData('alamat', e.target.value)}
                            disabled={processing}
                            placeholder="Jl. Poros Limboro, Desa Bonne-bonne, Kec. Limboro, Kab. Polewali Mandar"
                            className={`${inputClass} resize-none`}
                        />
                        {errors.alamat && <ErrorLabels error={errors.alamat} />}
                    </div>
                    <div className="space-y-1.5">
                        <label htmlFor="email" className={labelClass}>Email</label>
                        <input
                            id="email"
                            type="email"
                            value={data.email ?? ''}
                            onChange={(e) => setData('email', e.target.value)}
                            disabled={processing}
                            placeholder="pemdes.bonnebonne@gmail.com"
                            className={inputClass}
                        />
                        {errors.email && <ErrorLabels error={errors.email} />}
                    </div>
                    <div className="space-y-1.5">
                        <label htmlFor="telepon" className={labelClass}>Nomor Telepon</label>
                        <input
                            id="telepon"
                            type="tel"
                            value={data.telepon ?? ''}
                            onChange={(e) => setData('telepon', e.target.value)}
                            disabled={processing}
                            placeholder="+62 812-3456-7890"
                            className={inputClass}
                        />
                        {errors.telepon && <ErrorLabels error={errors.telepon} />}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={!isDirty || processing}
                    className="mt-auto w-full px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold transition cursor-pointer shadow-2xs disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Simpan Kontak Desa
                </button>
            </form>
        </div>
    );
};
export default KontakDesa;
