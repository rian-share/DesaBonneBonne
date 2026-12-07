import React from 'react';
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion'
import useFilterData from '../../../../../features/stunting/hooks/filterData';
import InputSearchCostome from '../../../../../components/inputSearchCostome';
import Pagination from '../../../../../components/pagination';
import ActionStunting from '../../../../../features/stunting/components/actionStunting';
import useKalkulasiData from '../../../../../features/stunting/hooks/kalkulasiData';
import {
  Baby,
  AlertTriangle,
  Check,
  Activity,
  HeartPulse,
  HeartOff,
  Apple,
  Plus,
  Download,
  Scale,
  Ruler,
  FileText,
  Pencil,
  Trash2
} from 'lucide-react';
import TemplateForm from '../../../../../components/templateForm';
import AddDataPosyandu from '../../../../../features/stunting/components/addDataPosyandu';
import SkeletonStunting from '../../../../../features/stunting/components/skeleton';
import { Deferred } from '@inertiajs/react';
import NoDataState from '../../../../../components/noDataState';
import LoadingSearch from '../../../../../components/loadingSearch';
const SubPageStunting = React.memo(({ stunting }) => {
  console.log('taiLaso')
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { search, setSearch, isLoading, submitData } = useFilterData();
  const { terindikasiStunting, resikoGiziKurang, penerimaPMT } = useKalkulasiData(stunting);
  const handlerSearch = (e) => {
    setSearch(e.target.value)
  }

  const getStatusStuntingBadge = (status) => {
    switch (status) {
      case 'Sangat Pendek':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700 border border-red-200">Sangat Pendek</span>;
      case 'Pendek':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-100 text-amber-700 border border-amber-200">Pendek</span>;
      case 'Normal':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">Normal</span>;
      case 'Tinggi':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700 border border-blue-200">Tinggi</span>;
      default:
        return <span className="text-slate-400 text-xs">-</span>;
    }
  };

  const getStatusGiziBadge = (status) => {
    switch (status) {
      case 'Gizi Buruk':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-rose-100 text-rose-800 border border-rose-200">Gizi Buruk</span>;
      case 'Gizi Kurang':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-800 border border-orange-200">Gizi Kurang</span>;
      case 'Gizi Baik':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-teal-100 text-teal-800 border border-teal-200">Gizi Baik</span>;
      case 'Gizi Lebih':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200">Gizi Lebih</span>;
      default:
        return <span className="text-slate-400 text-xs">-</span>;
    }
  };

  return (
    <Deferred data={'stunting'} fallback={<SkeletonStunting rowCount={10} />}>
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Balita Dipantau</p>
              <h3 className={`text-2xl font-bold text-slate-900 mt-1`}>{stunting?.data.length > 0 ? stunting?.data.length : 0}</h3>
              <p className="text-xs text-slate-400 mt-1">Anak usia 0-59 bulan</p>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Baby className="w-6 h-6" /></div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Terindikasi Stunting</p>
              <h3 className="text-2xl font-bold text-rose-600 mt-1">{terindikasiStunting > 0 ? terindikasiStunting : 0}</h3>
              <p className="text-xs text-rose-500 mt-1">Sangat Pendek & Pendek</p>
            </div>
            <div className="p-3 bg-rose-50 text-rose-600 rounded-xl"><AlertTriangle className="w-6 h-6" /></div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Risiko Gizi Kurang</p>
              <h3 className="text-2xl font-bold text-amber-600 mt-1">{resikoGiziKurang > 0 ? resikoGiziKurang : 0}</h3>
              <p className="text-xs text-amber-500 mt-1">Butuh perhatian gizi</p>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><HeartPulse className="w-6 h-6" /></div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Penerima Intervensi PMT</p>
              <h3 className="text-2xl font-bold text-emerald-600 mt-1">{penerimaPMT > 0 ? penerimaPMT : 0}</h3>
              <p className="text-xs text-slate-400 mt-1">Aktif terima PMT</p>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><Apple className="w-6 h-6" /></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-3 justify-between items-center">
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto flex-1">
              <form className="relative flex-1 max-w-sm" onSubmit={e => {
                e.preventDefault();
                submitData();
              }}>
                <InputSearchCostome data={search} setData={handlerSearch} clearData={_ => setSearch('')} />
              </form>

              <div className="flex gap-1 bg-slate-100 p-1 rounded-lg text-xs  font-medium overflow-x-scroll scrollbar-none">
                {['Semua', 'Sangat Pendek', 'Pendek', 'Normal', 'Tinggi'].map((status) => (
                  <button
                    key={status}
                    onClick={_ => {
                      submitData(status === 'Semua' ? '' : status)
                      setFilterStatus(status)
                    }}
                    disabled={filterStatus === status}
                    className={`px-3 py-1.5 rounded-md disabled:cursor-not-allowed transition ${filterStatus === status ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <button className="px-3 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-1.5"><Download className="w-4 h-4" /> Ekspor</button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-3.5 py-2 flex-1 justify-center bg-primary hover:bg-primary/70 text-white rounded-lg text-sm font-medium flex items-center gap-1.5 transition"
              >
                <Plus className="w-4 h-4" /> Catat Pengukuran
              </button>
            </div>
          </div>

          <div className={`overflow-x-auto scrollbar-thin transition-opacity duration-200 opacity-100`}>
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Identitas Balita</th>
                  <th className="p-4">Tanggal & Usia</th>
                  <th className="p-4">Antropometri</th>
                  <th className="p-4">Nilai Z-Score</th>
                  <th className="p-4">Status Stunting</th>
                  <th className="p-4">Status Gizi</th>
                  <th className="p-4 text-center">Status PMT</th>
                  <th className="p-4 text-center">Catatan</th>
                  <th className="p-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {isLoading ? <LoadingSearch title='Proses Filter Sedang Dilakukan' subTitle='Memfilter Data Posyandu Harap Tunggu Sebentar' /> : stunting?.data?.length === 0 ? (
                  <NoDataState
                    Icon={HeartOff}
                    title={'Data Tidak Ditemukan'}
                    body={'Belum ada data stunting dan gizi yang tersimpan, atau pencarian Anda tidak cocok dengan kriteria yang ada.'}
                  />
                ) : (
                  stunting?.data?.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-4">
                        <div className="font-semibold text-slate-900">
                          {item.penduduk?.nama_lengkap || 'Nama tidak tersedia'}
                        </div>
                        <div className="text-xs text-slate-400 font-mono mt-0.5">
                          NIK: {item.penduduk?.nik || '-'}
                        </div>
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        <div className="font-medium text-slate-800">
                          {new Date(item.tanggal_pemeriksaan).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </div>
                        <div className="text-xs text-slate-500 font-medium mt-0.5">
                          {item.usia_bulan} Bulan
                        </div>
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        <div className="flex flex-col gap-1 text-xs">
                          <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                            <Scale className="w-3.5 h-3.5 text-slate-400" />
                            <span>{item.berat_badan} kg</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                            <Ruler className="w-3.5 h-3.5 text-slate-400" />
                            <span>{item.tinggi_badan} cm</span>
                          </div>
                          {item.lingkar_kepala && (
                            <div className="flex items-center gap-1.5 text-slate-500">
                              <Activity className="w-3.5 h-3.5 text-slate-400" />
                              <span>LK: {item.lingkar_kepala} cm</span>
                            </div>
                          )}
                        </div>
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        <div className="text-xs font-mono space-y-1">
                          <div className="flex items-center justify-between gap-2 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                            <span className="text-slate-400">TB/U:</span>
                            <span className={`font-semibold ${item.zscore_tb_u < -2 ? 'text-red-600' : 'text-slate-700'}`}>
                              {item.zscore_tb_u ?? '-'}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-2 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                            <span className="text-slate-400">BB/U:</span>
                            <span className={`font-semibold ${item.zscore_bb_u < -2 ? 'text-amber-600' : 'text-slate-700'}`}>
                              {item.zscore_bb_u ?? '-'}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        {getStatusStuntingBadge(item.status_stunting)}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        {getStatusGiziBadge(item.status_gizi)}
                      </td>

                      <td className="p-4 text-center whitespace-nowrap">
                        {item.is_pmt ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <Check className="w-3.5 h-3.5" /> Menerima PMT
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-500">
                            <Apple className="w-3.5 h-3.5 text-slate-400" /> Belum PMT
                          </span>
                        )}
                      </td>

                      <td className="p-4 text-center whitespace-nowrap">
                        {item.catatan_kesehatan ? (
                          <div className="group relative inline-block">
                            <button className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition">
                              <FileText className="w-4 h-4 text-blue-600" />
                            </button>
                            <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block w-48 p-2.5 bg-slate-800 text-white text-xs rounded-lg shadow-lg text-left z-10 whitespace-normal">
                              {item.catatan_kesehatan}
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-300 text-xs">-</span>
                        )}
                      </td>

                      <td className="p-4 text-center whitespace-nowrap">
                        <ActionStunting nama_lengkap={item.penduduk?.nama_lengkap} id={item?.id} value={item} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            {stunting?.data.length > 10 && <Pagination Links={stunting?.links} />}
          </div>
        </div>

        <AnimatePresence>
          {isModalOpen && (
            <TemplateForm Components={AddDataPosyandu} title={'Catat Pemeriksaan Stunting & Gizi'} body={'Masukkan hasil pengukuran antropometri balita dan status tumbuh kembang'} setIsOpenForm={setIsModalOpen} />
          )}
        </AnimatePresence>
      </div>
    </Deferred>
  );
})
export default SubPageStunting