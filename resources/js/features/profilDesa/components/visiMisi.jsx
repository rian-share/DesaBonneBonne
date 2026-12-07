import React from "react";
import { useState, useEffect } from "react";
import { Minus, Plus, Target } from "lucide-react";
import { useAddVisiMisi } from '../hooks/useAddVisiMisi';
import LoadingSubmit from "../../../components/loadingSubmit";
import ErrorLabels from "../../../components/errorLabels";
const VisiMisi = React.memo(({ visi, misi = [] }) => {
    const [isUpdate, setIsUpdate] = useState(false);
    useEffect(() => {
        misi?.length > 0 && setData((d) => ({
            ...d,
            visi: visi,
            misidesa: [...misi]
        }))
    }, [misi, visi]);
    const { data, setData, processing, errors, submitData } = useAddVisiMisi(setIsUpdate, visi, misi);
    const tamabahMisi = _ => setData('misidesa', [
        ...data.misidesa,
        { misi: '' }
    ]);
    const kurangiMisi = _ => setData('misidesa', data.misidesa.filter((_, index) => index !== data.misidesa.length - 1))
    return (<div className="lg:col-span-2 bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary grid place-items-center shrink-0">
                <Target className="w-4 h-4" />
            </div>
            <div>
                <h3 className="font-extrabold text-stone-800 text-sm sm:text-base">Visi & Misi Desa</h3>
                <p className="text-xs text-stone-500 mt-0.5">Pernyataan visi dan misi resmi pemerintah desa</p>
            </div>
        </div>

        <form className="flex-1 flex flex-col gap-4" onSubmit={submitData}>
            <div className="relative space-y-4">
                {processing && <LoadingSubmit />}
                <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500">Visi Desa</label>
                    <textarea
                        rows={2}
                        className="w-full px-3 py-2.5 rounded-xl bg-bg border border-stone-200/80 text-sm text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition resize-none scrollbar-thin"
                        value={data.visi ?? visi ?? ''}
                        onChange={(e) => setData('visi', e.target.value)}
                        placeholder="Masukkan Visi Desa....."
                    />
                    {errors.visi && <ErrorLabels error={errors.visi} />}
                </div>

                <div className="space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">Poin-poin Misi Desa</p>
                    {data.misidesa.map((v, index) => <div key={index}>
                        <label className="flex items-center gap-2">
                            <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary text-[11px] font-extrabold grid place-items-center shrink-0">
                                {index + 1}
                            </span>
                            <input
                                type="text"
                                aria-label={`Misi Desa ${index + 1}`}
                                className="w-full px-3 py-2 rounded-xl bg-bg border border-stone-200/80 text-xs text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition"
                                value={v.misi}
                                placeholder="Masukkan Misi..."
                                onChange={(e) => setData((previewData) => ({
                                    ...previewData,
                                    misidesa: previewData.misidesa.map((value, indexData) => indexData == index ? { misi: e.target.value } : value)
                                }))}
                            />
                        </label>
                        {/* error per poin dari Laravel berkunci misidesa.{index}.misi */}
                        {errors[`misidesa.${index}.misi`] && (
                            <div className="pl-9">
                                <ErrorLabels error={errors[`misidesa.${index}.misi`]} />
                            </div>
                        )}
                    </div>
                    )
                    }
                    {errors.misidesa && <ErrorLabels error={errors.misidesa} />}
                    <div className="flex items-center pt-1 gap-2 w-full sm:w-auto">
                        <button
                            onClick={tamabahMisi}
                            type="button"
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary/10 hover:bg-primary/15 text-primary text-xs font-bold transition cursor-pointer w-full sm:w-auto"
                        >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Tambah Misi</span>
                        </button>


                        {data.misidesa?.length > misi?.length && <button
                            type="button"
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition cursor-pointer w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={kurangiMisi}
                        >
                            <Minus className="w-3.5 h-3.5" />
                            <span>Kurangi Misi</span>
                        </button>
                        }
                    </div>
                </div>
            </div>
            <button
                type="submit"
                className="mt-auto w-full px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold transition cursor-pointer shadow-2xs disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!isUpdate || processing}
            >
                Simpan Visi & Misi
            </button>
        </form>
    </div>)
})

export default VisiMisi;
