import React from 'react';
import PredikShareUi from "../../../components/predikShareUi";
import { useState, useEffect } from 'react';
import { route as link } from "ziggy-js";
import { router, usePage } from "@inertiajs/react";
import LoadingSubmit from "../../../components/loadingSubmit";
import useAddUsulanBansos from "../hooks/useAddUsulanBansos";
import ErrorLabels from "../../../components/errorLabels";
import EmptyProgramsBansos from './emptyProgramsBansos';
import usePredikShare from '../../../Hooks/predikShare';
const UsulBansosModal = ({ setIsOpenForm, idBansos, nik, skor_kelayakan, alasan_usulan,id }) => {
    const [predictiveSearch, setPredictiveSearch] = useState(null)
    const [isUpdate, setIsUpdate] = useState(false);
    const { programs, allKependudukan } = usePage().props
    const { setData, data, processing, submitData, errors } = useAddUsulanBansos(setIsOpenForm, setIsUpdate, nik, idBansos, skor_kelayakan, alasan_usulan,id);
    const dataPredik = usePredikShare(allKependudukan, data.nik);
    useEffect(_ => {
        idBansos && setData({
            bansos_program_id: idBansos,
            nik: nik,
            alasan_usulan: alasan_usulan,
            skor_kelayakan: skor_kelayakan
        })
    }, [idBansos, nik, skor_kelayakan, alasan_usulan]);
    console.log(isUpdate);
    if (programs.length === 0) return <EmptyProgramsBansos setIsOpenForm={setIsOpenForm} />
    return (
        <form
            onSubmit={submitData}
            className="flex flex-col flex-1 overflow-y-auto scrollbar-thin p-6 space-y-4"
        >
            <div className='relative'>
                {processing && <LoadingSubmit />}
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Pilih Program Bantuan <span className="text-rose-500">*</span>
                    </label>
                    <select
                        value={data.bansos_program_id ?? idBansos ?? ''}
                        onChange={(e) => setData('bansos_program_id', e.target.value)}
                        className="w-full p-3 border border-slate-200 rounded-xl text-slate-800 text-sm bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                        required
                    >
                        <option value={''}>-- Pilih Program Bansos --</option>
                        {programs?.map((item) => {
                            return (
                                <option key={item.id} value={item.id}>
                                    {item.nama_program} {item.tahun ? `(${item.tahun})` : ''}
                                </option>
                            )
                        })}
                    </select>
                    {errors?.bansos_program_id && <ErrorLabels error={errors.bansos_program_id} />}
                </div>

                <div className="relative">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Cari NIK / Kepala Keluarga <span className="text-rose-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={data.nik ?? nik ?? ''}
                        placeholder="Masukkan NIK 16 digit..."
                        className="w-full p-3 border placeholder:text-slate-400 text-slate-800 border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                        required
                        onChange={e => setData('nik', e.target.value)}
                    />
                    {errors?.nik && <ErrorLabels error={errors.nik} />}

                    {(dataPredik.length > 0 && !dataPredik?.includes(data.nik)) && (
                        <PredikShareUi
                            predictive_value={dataPredik}
                            setData={v => {
                                setData('nik', v)
                            }}
                        />
                    )}
                </div>

                <div>
                    <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-semibold text-slate-700">
                            Skor Kelayakan (0 - 100)
                        </label>
                        <span className="text-[11px] text-slate-400 font-normal">
                            (Opsional)
                        </span>
                    </div>
                    <input
                        type="number"
                        min="0"
                        max="100"
                        value={data.skor_kelayakan ?? skor_kelayakan ?? ''}
                        placeholder="Contoh: 85"
                        onChange={(e) => setData('skor_kelayakan', e.target.value)}
                        className="w-full p-3 border placeholder:text-slate-400 text-slate-800 border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                    />
                    {errors?.skor_kelayakan && <ErrorLabels error={errors.skor_kelayakan} />}
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Keterangan / Alasan Usulan Kelayakan
                    </label>
                    <textarea
                        rows="3"
                        value={data.alasan_usulan ?? alasan_usulan ?? ''}
                        onChange={(e) => setData('alasan_usulan', e.target.value)}
                        placeholder="Kondisi ekonomi, penghasilan, rumah non-permanen, lansia, dll..."
                        className="w-full p-3 border text-slate-800 border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none resize-none"
                    />
                    {errors?.alasan_usulan && <ErrorLabels error={errors.alasan_usulan} />}
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-auto">
                <button
                    type="button"
                    onClick={() => setIsOpenForm({})}
                    className="px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gray-400/80 hover:bg-gray-400/70 active:scale-[0.98] transition-all cursor-pointer"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={processing || isUpdate}
                    className="px-5 disabled:cursor-not-allowed disabled:bg-primary/70 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/70 active:scale-[0.98] transition-all cursor-pointer shadow-sm shadow-primary/30 disabled:opacity-50"
                >
                    Kirim Usulan
                </button>
            </div>
        </form>
    );
};

export default UsulBansosModal;