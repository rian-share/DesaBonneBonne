import { Layers, Calendar, Hash, Tag, CheckCircle2 } from 'lucide-react';
import useAddKelompok from '../hooks/useAddKelompok';
import ErrorLabels from '../../../components/errorLabels';
import LoadingSubmit from '../../../components/loadingSubmit';
import { useState } from 'react';
const AddKelompok = ({ setIsOpenForm, value }) => {
    const [isUpdate, setIsUpdate] = useState(false)
    const { data, setData, processing, errors, submit, tahun_sebelumnya } = useAddKelompok(setIsOpenForm, value, setIsUpdate)
    return (
        <form
            onSubmit={submit}
            className="flex-1 overflow-y-auto scrollbar-thin flex flex-col justify-between p-6 space-y-6 bg-bg text-slate-800"
        >
            <div className="space-y-5 relative">
                {processing && <LoadingSubmit />}
                <div className="space-y-1.5">
                    <label className="block text-xs font-bold  text-slate-500">
                        Jenis Kelompok Anggaran <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                        {['Pendapatan', 'Belanja', 'Pembiayaan'].map((option) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => setData('jenis', option)}
                                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${data.jenis === option
                                    ? option === 'Pendapatan'
                                        ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-xs'
                                        : option === 'Belanja'
                                            ? 'bg-amber-50 border-amber-500 text-amber-700 shadow-xs'
                                            : 'bg-blue-50 border-blue-500 text-blue-700 shadow-xs'
                                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                                    }`}
                            >
                                <Tag className="w-3.5 h-3.5" />
                                {option}
                            </button>
                        ))}
                    </div>
                    {errors.jenis && <ErrorLabels error={errors.jenis} />}
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="nama_kelompok" className="block text-xs font-bold  text-slate-500">
                        Nama Kelompok APBDes <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            id="nama_kelompok"
                            type="text"
                            value={data.nama_kelompok}
                            onChange={(e) => setData('nama_kelompok', e.target.value)}
                            placeholder="Contoh: Pendapatan Asli Desa (PADes)"
                            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white transition"
                        />
                        <Layers className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.nama_kelompok && <ErrorLabels error={errors.nama_kelompok} />}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label htmlFor="tahun_anggaran" className="block text-xs font-bold  text-slate-500">
                            Tahun Anggaran <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                            <select
                                id="tahun_anggaran"
                                value={data.tahun_anggaran}
                                onChange={(e) => setData('tahun_anggaran', e.target.value)}
                                className="w-full pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:border-slate-400 focus:bg-white transition cursor-pointer appearance-none"
                            >
                                {
                                    tahun_sebelumnya.map(
                                        v => <option value={v}>{`tahun ${v}`}</option>
                                    )
                                }
                            </select>
                            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        {errors.tahun_anggaran && <ErrorLabels error={errors.tahun_anggaran} />}
                    </div>
                </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2 shrink-0">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    className="px-4 py-2.5 text-xs font-bold text-slate-600 bg-gray-300 hover:bg-slate-200 rounded-xl transition cursor-pointer"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={processing || isUpdate}
                    className="px-5 py-2.5 disabled:cursor-not-allowed disabled:bg-primary/70 text-xs font-bold text-white bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{processing ? 'Menyimpan...' : value ? 'Simpan Perubahan' : 'Tambah Kelompok'}</span>
                </button>
            </div>
        </form>
    );
};

export default AddKelompok;