import React, { useRef, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { iconMarker, Daftar_kategori } from '../../../utils/maps';
import useAddKategori from '../hooks/useAddKategori';
import ErrorLabels from '../../../components/errorLabels';
import LoadingSubmit from '../../../components/loadingSubmit';
const AddKategori = ({ setIsOpenForm, value }) => {
  const divWrap = useRef(null);
  const [isUpdate, setIsUpdate] = useState(false);
  const { data, setData, errors, processing, submit } = useAddKategori(setIsOpenForm, value, setIsUpdate);
  console.log(data.kategori_palsu);
  useEffect(_ => {
    if (value?.id) {
      const icon = iconMarker.find(v => v.id === value.icon_marker);
      const kategori_palsu = Daftar_kategori.find(v => v.value === value.nama_kategori) ? value.nama_kategori : 'lainnya';
      setData(
        _ => ({
          kategori_palsu: kategori_palsu, 
          nama_kategori: value.nama_kategori,
          icon_marker: icon.id
        })
      )
    }
  }, [])
  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        divWrap.current.scroll({
          top: 0,
          behavior: 'smooth',
        })
        submit()
      }}
      className="flex flex-col h-full max-h-[85vh] sm:max-h-[90vh] text-slate-800 overflow-hidden"
    >
      <div ref={divWrap} className="p-4 sm:p-6 overflow-y-auto relative space-y-5 flex-1 custom-scrollbar">
        {processing && <LoadingSubmit />}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Jenis Kategori Utama (Sistem) <span className="text-rose-500">*</span>
          </label>
          <select
            value={data.kategori_palsu}
            onChange={e => {
              const data = Daftar_kategori.find(v => v.value === e.target.value)
              const marker = iconMarker.find(v => v.id === data.defaultIcon);
              setData(_ => ({
                nama_kategori: e.target.value,
                kategori_palsu: e.target.value,
                icon_marker: marker.id
              }))
            }}
            className="w-full p-2.5 bg-bg border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:border-primary"
          >
            <option value={''}>Pilih Kategori</option>
            {Daftar_kategori.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          <p className="text-[11px] text-slate-400 mt-1">
            Memastikan modul lain (seperti Posyandu) mendeteksi kategori ini secara otomatis.
          </p>
        </div>

        {data.kategori_palsu === 'lainnya'
          &&
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Nama Kategori Tampilan (nama_kategori) <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={data.nama_kategori}
              onChange={(e) => setData('nama_kategori', e.target.value)}
              placeholder="Contoh: Posyandu Bonne-Bonne, Kios Tani, dll."
              className="w-full p-2.5 bg-bg border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:border-primary"
              required
            />
          </div>
        }
        {errors.nama_kategori && <ErrorLabels error={errors.nama_kategori} />}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-2">
            Pilih Ikon Penanda Peta (icon_marker) <span className="text-rose-500">*</span>
          </label>

          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2.5">
            {iconMarker.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setData('icon_marker', item.id)}
                  className={`p-2.5 rounded-xl border flex items-center justify-between text-left transition-all group ${data.icon_marker === item.id
                    ? 'border-primary bg-primary/5 text-primary ring-2 ring-primary/20 font-semibold shadow-xs'
                    : 'border-slate-200 bg-bg text-slate-600 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-1">
                    <div className={`p-1.5 rounded-lg shrink-0 transition-colors ${item.id === data.icon_marker ? 'bg-primary text-white' : 'bg-white text-slate-500 border border-slate-200 group-hover:border-slate-300'
                      }`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="text-xs truncate">{item.label}</span>
                  </div>
                  {item.id === data.icon_marker && <Check className="w-4 h-4 text-primary shrink-0 ml-1" />}
                </button>
              );
            })}
          </div>
          {errors.icon_marker && <ErrorLabels error={errors.icon_marker} />}
        </div>
      </div>

      <div className="shrink-0  border-t border-slate-100 p-4 sm:px-6 py-3 flex justify-end gap-2 shadow-xs z-10">
        <button
          type="button"
          onClick={() => setIsOpenForm && setIsOpenForm(false)}
          className="px-4 py-2.5 bg-gray-200 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-300 transition-all cursor-pointer"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={processing || isUpdate}
          className="px-5 py-2.5 disabled:cursor-not-allowed disabled:bg-primary/70 bg-primary hover:bg-primary/80 text-white rounded-xl text-xs font-medium shadow-sm flex items-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
        >
          Simpan Kategori
        </button>
      </div>

    </form>
  );
};

export default AddKategori;