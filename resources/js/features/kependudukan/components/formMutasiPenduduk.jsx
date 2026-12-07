import React from 'react';
import { ShieldAlert, Activity } from 'lucide-react';
import { router, usePage } from '@inertiajs/react';
import { route as link } from 'ziggy-js';
import useUpdateMutasi from '../hooks/updateMutasi';
import LoadingSubmit from '../../../components/loadingSubmit';
import usePredikShare from '../../../Hooks/predikShare';
import PredikShareUi from '../../../components/predikShareUi';
const FormMutasiPenduduk = ({ setIsModalOpen, allKependudukan }) => {
  const { processing, data, setData, errors, submitData } = useUpdateMutasi(setIsModalOpen);
  const dataPredik = usePredikShare(allKependudukan, data.nik);
  return (
    <form
      onSubmit={submitData}
      className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 custom-scrollbar text-slate-800"
    >
      <div className="space-y-4 relative">
        {processing && <LoadingSubmit />}
        <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-900 leading-relaxed font-normal">
            Pencatatan mutasi akan memperbarui kolom <span className="font-semibold text-amber-950">status_mutasi</span> pada data warga terdaftar secara otomatis.
          </p>
        </div>

        <div className="space-y-3 bg-slate-50/70 border border-slate-200/60 p-4 rounded-2xl relative">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Pilih Penduduk (NIK) <span className="text-rose-500">*</span>
            </label>
            {errors?.nik && <p className="text-red-500 text-xs mt-0.5">{errors?.nik}</p>}
            <input
              type="text"
              value={data.nik}
              maxLength={16}
              minLength={16}
              placeholder="Ketik NIK atau Nama warga..."
              className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
              required
              onChange={(e) => {
                setData('nik', e.target.value)
              }}
            />
            {
              (dataPredik.length > 0 && !dataPredik?.includes(data.nik)  )  && <PredikShareUi predictive_value={dataPredik} setData={(v) => setData('nik',v) } />
            }
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Jenis Peristiwa Mutasi <span className="text-rose-500">*</span>
            </label>
            <select onChange={(e) => setData('status_mutasi', e.target.value)} value={data.status_mutasi} className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" required>
              <option value="Pindah">Pindah Keluar Desa</option>
              <option value="Datang">Pindah Masuk / Pendatang</option>
              <option value="Meninggal">Meninggal Dunia</option>
              <option value="Ada">Ada</option>
            </select>
            {errors?.status_mutasi && <p className="text-red-500 text-xs mt-0.5">{errors?.status_mutasi}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Keterangan Tambahan / Alasan
            </label>
            <textarea
              onChange={(e) => setData('alasan', e.target.value)}
              value={data.alasan}
              rows={3}
              placeholder="Catatan alamat pindah baru, tanggal meninggal, atau nomor surat..."
              className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all resize-none"
            />
            {errors?.alasan && <p className="text-red-500 text-xs mt-0.5">{errors?.alasan}</p>}
          </div>
        </div>
      </div>

      {/* Footer Action Buttons */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={() => setIsModalOpen(false)}
          className="px-4 py-2.5 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all cursor-pointer"
        >
          Batal
        </button>
        <button
          type="submit"
          className="px-5 py-2.5 bg-primary hover:bg-primary/70 text-white rounded-xl text-xs font-medium shadow-sm flex items-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
        >
          <Activity className="w-4 h-4 text-white" />
          <span>Simpan Perubahan Mutasi</span>
        </button>
      </div>
    </form>
  );
};

export default FormMutasiPenduduk;