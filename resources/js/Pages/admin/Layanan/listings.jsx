import React, { useState, useRef, createContext } from 'react';
import AdminLayout from '../../../Layouts/adminLayout';
import {
  MapPin, Plus, FolderPlus, Map, ListFilter, Pencil, Trash2,
  AlertTriangle, X, Settings2
} from 'lucide-react';
import DaftarListings from '../../../features/listings/components/daftarListings';
import Maps from '../../../features/listings/components/maps';
import TemplateForm from '../../../components/templateForm';
import AddKategori from '../../../features/listings/components/addKategori';
import { AnimatePresence, motion } from 'framer-motion';
import { Deferred, Head, router } from '@inertiajs/react';
import SearchKategori from '../../../features/listings/components/searchkategori';
import SkeletonListings from '../../../features/listings/components/skeletonListings';
import AddListings from '../../../features/listings/components/addListings';
import TemplateModalManagement from '../../../components/templateModalManagement';
import ManagementKategori from '../../../features/listings/components/managementKategori';
export const ContextMap = createContext({});
export default function ListingPetaPage({ kategori = [], listings = [] }) {
  const [activeListing, setActiveListing] = useState(null);
  const [mobileTab, setMobileTab] = useState('list');
  const [isListingModalOpen, setIsListingModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isManageCategoryOpen, setIsManageCategoryOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [isLoading, setLoading] = useState(false);

  const mapRef = useRef(null);
  const mapPopUp = useRef({});

  // Handler Hapus Kategori via Inertia
  const handleDeleteCategory = (id) => {
    router.delete(route('kategori.destroy', id), {
      onSuccess: () => setCategoryToDelete(null),
      preserveScroll: true,
    });
  };


  return (
    <ContextMap.Provider value={{ mapRef, mapPopUp }}>
      <Deferred data={['kategori', 'listings']} fallback={<SkeletonListings />}>
        <div className="space-y-6">
        <Head title='Listings Desa Bonne-Bonne' />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                Listing & Peta Potensi Desa
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">Kelola data pemetaan wisata, UMKM, aset, dan fasilitas publik desa</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex lg:hidden bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold mr-auto sm:mr-0">
                <button
                  onClick={() => setMobileTab('list')}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1 transition ${mobileTab === 'list' ? 'bg-primary text-white shadow-sm' : 'text-slate-600'}`}
                >
                  <ListFilter className="w-3.5 h-3.5" /> Daftar
                </button>
                <button
                  onClick={() => setMobileTab('map')}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1 transition ${mobileTab === 'map' ? 'bg-primary text-white shadow-sm' : 'text-slate-600'}`}
                >
                  Peta
                </button>
              </div>

              <button
                onClick={() => setIsManageCategoryOpen(true)}
                className="px-3.5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
              >
                <Settings2 className="w-4 h-4 text-slate-500" /> Kelola Kategori
              </button>

              <button
                onClick={_ => {
                  setIsCategoryModalOpen(true);
                }}
                className="px-3.5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
              >
                <FolderPlus className="w-4 h-4 text-primary" /> + Kategori
              </button>

              <button
                onClick={() => setIsListingModalOpen(true)}
                className="px-3.5 py-2 bg-primary hover:opacity-90 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-sm transition"
              >
                <Plus className="w-4 h-4" /> + Listing Baru
              </button>
            </div>
          </div>

          <SearchKategori categori={kategori} setLoading={setLoading} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <DaftarListings
              listings={listings}
              mobileTab={mobileTab}
              activeListing={activeListing}
              setMobileTab={setMobileTab}
              isLoading={isLoading}
            />
            <div className={`lg:col-span-7 transition-all duration-300 ease-in-out ${mobileTab === 'list' ? 'max-h-0 overflow-hidden opacity-0 lg:max-h-none lg:opacity-100 lg:overflow-visible' : 'block'}`}>
              <Maps />
            </div>
          </div>

          <AnimatePresence>
            {isCategoryModalOpen && (
              <TemplateForm
                key={'fromAddKategori'}
                Components={AddKategori}
                setIsOpenForm={setIsCategoryModalOpen}
                title={'Tambah Kategori Peta'}
                body={'Tambahkan kategori baru beserta ikon penandanya untuk peta interaktif desa.'}
              />
            )}

            {isListingModalOpen && (
              <TemplateForm
                key={'fromAddListings'}
                Components={AddListings}
                setIsOpenForm={setIsListingModalOpen}
                title={'Tambah Listing Pada Peta'}
                body={'Masukkan alamat lengkap dan tentukan koordinat latitude serta longitude agar lokasi muncul secara presisi pada peta digital desa.'}
              />
            )}

            {isManageCategoryOpen &&
              <TemplateModalManagement
                key={'manageKategori'}
                Component={ManagementKategori}
                data={kategori}
                setIsOpenForm={setIsManageCategoryOpen}
              />
            }

            {categoryToDelete && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-2xl p-5 shadow-xl border border-slate-200/80 w-full max-w-sm text-center"
                >
                  <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800">Hapus Kategori?</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Kategori <span className="font-semibold text-slate-700">"{categoryToDelete.nama_kategori}"</span> akan dihapus permanen.
                  </p>

                  <div className="mt-5 flex gap-2">
                    <button
                      onClick={() => setCategoryToDelete(null)}
                      className="flex-1 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition"
                    >
                      Batal
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(categoryToDelete.id)}
                      className="flex-1 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-sm transition"
                    >
                      Ya, Hapus
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </Deferred>
    </ContextMap.Provider>
  );
}

ListingPetaPage.layout = (child) => <AdminLayout children={child} />;