import { MapPin, MapPinOff, Phone, Plus } from "lucide-react";
import ActionListings from '../../../features/listings/components/actionListings';
import { useContext } from "react";
import { ContextMap } from "../../../Pages/admin/Layanan/listings";
import { delay } from "../../../utils/time";
const DaftarListings = ({ listings, mobileTab, isLoading, setMobileTab }) => {
  const { mapPopUp, mapRef } = useContext(ContextMap);
  console.log(isLoading)
  return (
    <div
      className={`lg:col-span-5 space-y-3 transition-all ease-in-out duration-300 ${mobileTab === 'map' ? 'max-h-0 overflow-hidden opacity-0 lg:max-h-none lg:overflow-visible lg:opacity-100' : 'block'}`}>
      {isLoading ?
        [1, 2, 3].map((item) => (
          <div
            key={item}
            className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm animate-pulse"
          >
            <div className="flex gap-3.5">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-slate-200 shrink-0" />

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-1">
                  <div className="h-4 bg-slate-200 rounded-md w-1/2" />
                  <div className="h-4 bg-slate-200 rounded-full w-12" />
                </div>

                <div className="space-y-1.5 mt-2.5">
                  <div className="h-3 bg-slate-200 rounded-md w-full" />
                  <div className="h-3 bg-slate-200 rounded-md w-4/5" />
                </div>

                <div className="h-3 bg-slate-200 rounded-md w-2/3 mt-3" />
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
              <div className="h-3 bg-slate-200 rounded-md w-28" />

              <div className="flex items-center gap-1.5">
                <div className="h-6 w-14 bg-slate-200 rounded-lg" />
                <div className="h-6 w-20 bg-slate-200 rounded-lg" />
              </div>
            </div>
          </div>
        ))
        : listings?.length > 0 ? (
          listings.map((item) => (
            <div
              key={item.id}
              onClick={async _ => {
                setMobileTab('map');
                await delay(100);
                mapRef.current.flyTo([item.latitude, item.longitude], 19, {
                  duration: 0.5
                });
                await delay(1000);
                mapPopUp.current[item.id].openPopup();
              }}
              className={`bg-white rounded-2xl p-4 border transition-all cursor-pointer shadow-sm hover:shadow-md border-slate-200/80 hover:border-slate-300'`}
            >
              <div className="flex gap-3.5">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-100 relative">
                  <img src={`/storage/${item.foto_json.foto}`} alt={item.nama_listing} className="w-full h-full object-cover object-center object-top" />
                  <span className="absolute top-1 left-1 bg-white/90 backdrop-blur-md px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-700">
                    {item.kategori_nama}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <h3 className="text-sm font-bold text-slate-900 truncate">{item.nama_listing}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${item.status_aktif ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                      {item.status_aktif ? 'Aktif' : 'Non-Aktif'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2 mt-1">{item.deskripsi}</p>

                  <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-2">
                    <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="truncate">{item.alamat_lengkap}</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[11px] font-mono text-slate-400">
                  {item.latitude}, {item.longitude}
                </span>

                <div className="flex items-center gap-1.5">
                  <ActionListings item={item} />
                  {item.kontak_pemilik &&
                    <a
                      href={`https://wa.me/${item.kontak_pemilik}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg font-medium text-[11px] flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3" /> No Wa
                    </a>
                  }
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200/80 shadow-sm text-center flex flex-col items-center justify-center min-h-[380px]">
            <div className="w-14 h-14 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mb-3">
              <MapPinOff className="w-7 h-7" />
            </div>

            <div className="space-y-1 max-w-xs mx-auto">
              <h3 className="text-base font-bold text-slate-800">Belum Ada Data Listing</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Data lokasi atau potensi desa belum tersedia. Silakan tambahkan data listing baru untuk menampilkan marker pada peta.
              </p>
            </div>

            <button
              onClick={e => {
                e.stopPropagation()
                setIsListingModalOpen(true)
              }}
              className="mt-5 px-4 py-2.5 bg-primary hover:opacity-90 active:scale-95 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Tambah Listing Baru
            </button>
          </div>
        )}
    </div>
  )
}
export default DaftarListings;