import { Save, Search } from 'lucide-react';
import useAddDataPosyandu from '../hooks/useAddDataPosyandu';
import PredikShareUi from '../../../components/predikShareUi';
import usePredikShare from '../../../Hooks/predikShare';
import ErrorLabels from '../../../components/errorLabels';
import LoadingSubmit from '../../../components/loadingSubmit';
import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
const AddDataPosyandu = ({ setIsOpenForm, value }) => {
    const [isUpdate, setIsUpdate] = useState(false);
    const { data, setData, processing, errors, submitData } = useAddDataPosyandu(setIsOpenForm, value,setIsUpdate);
    const { kependudukan: penduduk } = usePage().props;
    const dataPredik = usePredikShare(penduduk, data.nik);
    console.log(isUpdate);
    useEffect(() => {
        value?.id && setData(page => ({
            nik: value?.penduduk?.nik ?? '',
            berat_badan: value?.berat_badan ?? '',
            is_pmt: value?.is_pmt,
            catatan_kesehatan: value?.catatan_kesehatan ?? '',
            lingkar_kepala: value?.lingkar_kepala ?? '',
            tanggal_pemeriksaan: value?.tanggal_pemeriksaan ?? page.tanggal_pemeriksaan,
            tinggi_badan: value?.tinggi_badan ?? '',
            usia_bulan: value?.usia_bulan ?? ''
        }));
    }, [value])
    return (
        <form onSubmit={submitData} className="flex flex-col flex-1 overflow-hidden">
            <div className={`p-6 ${processing ? 'overflow-hidden' : 'overflow-y-auto scrollbar-thin'}  relative space-y-4 flex-1`}>
                {processing && < LoadingSubmit />}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className='relative'>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                            NIK Balita / Anak <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                maxLength={16}
                                placeholder="Masukkan 16 digit NIK..."
                                value={data.nik}
                                onChange={(e) => {
                                    setData('nik', e.target.value)
                                }}
                                className="w-full pl-9 pr-3 py-2 text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-slate-300 focus:outline-none focus:border-primary font-mono bg-white"
                                required
                            />
                            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        </div>
                        {(dataPredik?.length > 0 && !dataPredik.includes(data.nik)) && <PredikShareUi setData={(v) => setData('nik', v)} predictive_value={dataPredik} />}
                        {errors.nik && <p className="text-xs text-red-500 mt-1">{errors.nik}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Lokasi Posyandu
                        </label>
                        <select
                            value={data.listing_id}
                            onChange={(e) => setData('listing_id', e.target.value)}
                            className="w-full px-3 py-2 text-sm text-slate-800 rounded-xl border border-slate-300 focus:outline-none focus:border-primary bg-white"
                        >
                            <option value="" disabled>-- Pilih Lokasi Posyandu --</option>
                            <option value="1">Kampung Durian Runtuh</option>
                            <option value="2">Bonde</option>
                            <option value="3">Kampung Baru</option>
                        </select>
                        {errors.listing_id && <p className="text-xs text-red-500 mt-1">{errors.listing_id}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Tanggal Pemeriksaan <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="date"
                            placeholder="Pilih tanggal"
                            value={data.tanggal_pemeriksaan}
                            onChange={(e) => setData('tanggal_pemeriksaan', e.target.value)}
                            className="w-full px-3 py-2 text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-slate-300 focus:outline-none focus:border-primary bg-white"
                            required
                        />
                        {errors.tanggal_pemeriksaan && <p className="text-xs text-red-500 mt-1">{errors.tanggal_pemeriksaan}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Usia (Bulan) <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            min="0"
                            placeholder="Contoh: 24"
                            value={data.usia_bulan}
                            onChange={(e) => setData('usia_bulan', e.target.value)}
                            className="w-full px-3 py-2 text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-slate-300 focus:outline-none focus:border-primary bg-white"
                            required
                        />
                        {errors.usia_bulan && <p className="text-xs text-red-500 mt-1">{errors.usia_bulan}</p>}
                    </div>
                </div>

                {/* Section 3: Antropometri */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Berat Badan (kg) <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            placeholder="Contoh: 8.5"
                            value={data.berat_badan}
                            onChange={(e) => setData('berat_badan', e.target.value)}
                            className="w-full px-3 py-2 text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-slate-300 focus:outline-none focus:border-primary bg-white"
                            required
                        />
                        {errors.berat_badan && <p className="text-xs text-red-500 mt-1">{errors.berat_badan}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Tinggi Badan (cm) <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            placeholder="Contoh: 75.0"
                            value={data.tinggi_badan}
                            onChange={(e) => setData('tinggi_badan', e.target.value)}
                            className="w-full px-3 py-2 text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-slate-300 focus:outline-none focus:border-primary bg-white"
                            required
                        />
                        {errors.tinggi_badan && <p className="text-xs text-red-500 mt-1">{errors.tinggi_badan}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Lingkar Kepala (cm)
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            placeholder="Contoh: 42.5"
                            value={data.lingkar_kepala}
                            onChange={(e) => setData('lingkar_kepala', e.target.value)}
                            className="w-full px-3 py-2 text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-slate-300 focus:outline-none focus:border-primary bg-white"
                        />
                        {errors.lingkar_kepala && <p className="text-xs text-red-500 mt-1">{errors.lingkar_kepala}</p>}
                    </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200/60">
                    <input
                        type="checkbox"
                        id="is_pmt"
                        checked={!!data.is_pmt}
                        onChange={(e) => setData('is_pmt', e.target.checked)}
                        className="w-4 h-4 accent-primary rounded border-slate-300 focus:ring-primary cursor-pointer"
                    />
                    <label htmlFor="is_pmt" className="text-xs font-semibold text-slate-700 cursor-pointer">
                        Menerima Pemberian Makanan Tambahan (PMT)
                    </label>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Catatan Kesehatan
                    </label>
                    <textarea
                        rows="3"
                        placeholder="Masukkan catatan riwayat kesehatan atau saran medis..."
                        value={data.catatan_kesehatan}
                        onChange={(e) => setData('catatan_kesehatan', e.target.value)}
                        className="w-full px-3 py-2 text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-slate-300 focus:outline-none focus:border-primary bg-white"
                    ></textarea>
                    {errors.catatan_kesehatan && <p className="text-xs text-red-500 mt-1">{errors.catatan_kesehatan}</p>}
                </div>

            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-200/60 rounded-xl transition-colors cursor-pointer"
                >
                    Batal
                </button>

                <button
                    type="submit"
                    disabled={processing || isUpdate}
                    className="flex items-center disabled:cursor-not-allowed disabled:bg-primary/70 gap-2 px-5 py-2 text-xs font-semibold text-white bg-primary hover:bg-primary/90 rounded-xl shadow-md transition-all disabled:opacity-50 cursor-pointer"
                >
                    <Save className="w-4 h-4" />
                    {processing ? 'Menyimpan...' : 'Simpan Data'}
                </button>
            </div>
        </form>
    );
};

export default AddDataPosyandu;