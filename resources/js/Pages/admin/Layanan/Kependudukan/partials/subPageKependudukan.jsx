import { useState } from 'react';
import React from 'react';
import { router } from '@inertiajs/react';
import { route as link } from 'ziggy-js';
import { Head } from '@inertiajs/react';
import {
  Users, Home, UserCheck, ArrowUpRight, ArrowDownRight, Activity,
  Search, Download, UserPlus, UserMinus, UserX, X, PieChart
} from 'lucide-react';
import Pagination from '../../../../../components/pagination';
import ActionKependudukan from '../../../../../features/kependudukan/components/actionKependudukan';
import TambahPenduduk from '../../../../../features/kependudukan/layouts/tambahPenduduk';
import { AnimatePresence } from 'framer-motion';
import LoadingSearch from '../../../../../components/loadingSearch';
import SkeletonKependudukan from '../../../../../features/kependudukan/components/skeletonKependudukan';
import { Deferred } from '@inertiajs/react';
import useSearchKependudukan from '../../../../../features/kependudukan/hooks/searchKependudkan';
import useKalkulasiPenduduk from '../../../../../features/kependudukan/hooks/kalkulasiPenduduk';
const SubPageKependudukan = React.memo(({ kependudukan, allKependudukan }) => {
  const [filterMutasi, setFilterMutasi] = useState('Semua');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('tambah');
  const { data, processing, setData, submitData } = useSearchKependudukan();
  const [isLoading, setIsLoading] = useState(false);
  const {totalPenduduk, totalKepalaKeluarga, rasioJenisKelamin, mutasiBulanIni} = useKalkulasiPenduduk(allKependudukan);
  const statsDummy = {
    totalPenduduk: 1412,
    totalKK: 420,
    lakiLaki: 710,
    perempuan: 702,
    mutasiMasuk: 3,
    mutasiKeluar: 1,
  };

  const getStatusBadge = (statusMutasi) => {
    const base = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border whitespace-nowrap';
    switch (statusMutasi) {
      case 'Ada': return <span className={`${base} bg-emerald-50 text-emerald-700 border-emerald-200`}><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />Ada / Tetap</span>;
      case 'Pindah': return <span className={`${base} bg-amber-50 text-amber-700 border-amber-200`}><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Pindah</span>;
      case 'Datang': return <span className={`${base} bg-blue-50 text-blue-700 border-blue-200`}><span className="w-1.5 h-1.5 rounded-full bg-blue-500" />Datang</span>;
      case 'Meninggal': return <span className={`${base} bg-rose-50 text-rose-700 border-rose-200`}><span className="w-1.5 h-1.5 rounded-full bg-rose-500" />Meninggal</span>;
      default: return null;
    }
  };

  // Tampilan saja: data komposisi usia masih statis seperti sebelumnya
  const komposisiUsia = [
    { label: 'Balita', persen: 10, color: 'bg-amber-400' },
    { label: 'Anak', persen: 22, color: 'bg-blue-400' },
    { label: 'Produktif', persen: 58, color: 'bg-emerald-500' },
    { label: 'Lansia', persen: 10, color: 'bg-purple-400' },
  ];

  return (
    <Deferred data={['kependudukan', 'allKependudukan']} fallback={<SkeletonKependudukan />}>
      <div className="space-y-4 bg-bg mt-2 text-stone-800">
        {/* 1. Bento Demografi */}
        <div className="grid grid-cols-12 gap-4">
          {/* Tile utama: Total Penduduk */}
          <div className="col-span-12 lg:col-span-4 relative overflow-hidden bg-primary text-bg rounded-3xl p-6 flex flex-col justify-between shadow-sm shadow-stone-900/10 min-h-44">
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-bg/10 pointer-events-none" aria-hidden="true" />
            <div className="absolute -bottom-20 -left-10 w-40 h-40 rounded-full bg-bg/5 pointer-events-none" aria-hidden="true" />
            <div className="relative flex items-center justify-between">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg/15 ring-1 ring-bg/20 text-[11px] font-bold tracking-wide">
                <Users className="w-3.5 h-3.5" />
                Total Penduduk
              </span>
            </div>
            <div className="relative mt-6">
              <p className="text-4xl sm:text-5xl font-black tracking-tight tabular-nums">{totalPenduduk}</p>
              <p className="text-xs text-bg/80 mt-1">Jiwa terdaftar di data kependudukan desa</p>
            </div>
          </div>

          {/* Tile KPI sekunder */}
          <div className="col-span-12 lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-3xl bg-white/80 border border-stone-200/80 flex flex-col justify-between hover:bg-white hover:shadow-sm transition">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">Kepala Keluarga</span>
                <span className="p-2 rounded-xl bg-primary/10 text-primary shrink-0"><Home className="w-4 h-4" /></span>
              </div>
              <div className="mt-4">
                <p className="text-3xl font-black tracking-tight tabular-nums">{totalKepalaKeluarga}</p>
                <p className="text-[11px] text-stone-400 mt-0.5">Jumlah KK terdaftar</p>
              </div>
            </div>

            <div className="p-5 rounded-3xl bg-white/80 border border-stone-200/80 flex flex-col justify-between hover:bg-white hover:shadow-sm transition">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">Rasio L / P</span>
                <span className="p-2 rounded-xl bg-primary/10 text-primary shrink-0"><UserCheck className="w-4 h-4" /></span>
              </div>
              <div className="mt-4">
                <p className="text-3xl font-black tracking-tight tabular-nums">{rasioJenisKelamin}</p>
                <p className="text-[11px] text-stone-400 mt-0.5">Laki-laki vs Perempuan</p>
              </div>
            </div>

            <div className="p-5 rounded-3xl bg-primary/5 border border-primary/30 flex flex-col justify-between hover:bg-primary/10 transition">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">Mutasi Bulan Ini</span>
                <span className="p-2 rounded-xl bg-primary/10 text-primary shrink-0"><Activity className="w-4 h-4" /></span>
              </div>
              <div className="mt-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-0.5 text-2xl font-black text-emerald-600 tabular-nums"><ArrowUpRight className="w-5 h-5" />{mutasiBulanIni.datangAtauPindah}</span>
                  <span className="inline-flex items-center gap-0.5 text-2xl font-black text-rose-600 tabular-nums"><ArrowDownRight className="w-5 h-5" />{mutasiBulanIni.meninggal}</span>
                </div>
                <p className="text-[11px] text-primary/80 font-semibold mt-0.5">Datang / Pindah &amp; Meninggal</p>
              </div>
            </div>

            {/* Komposisi Usia */}
            <div className="sm:col-span-3 p-5 rounded-3xl bg-white/80 border border-stone-200/80">
              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <span className="flex items-center gap-2 text-xs font-bold text-stone-700">
                  <span className="p-1.5 rounded-lg bg-primary/10 text-primary"><PieChart className="w-3.5 h-3.5" /></span>
                  Komposisi Usia Penduduk
                </span>
                <span className="text-[11px] text-stone-400">Usia Produktif (18-59 Thn) Dominan 58%</span>
              </div>
              <div className="w-full bg-stone-100 rounded-full h-3 flex overflow-hidden">
                {komposisiUsia.map(k => (
                  <div key={k.label} className={`${k.color} h-full border-r-2 border-white last:border-r-0`} style={{ width: `${k.persen}%` }} />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-[11px] text-stone-500">
                {komposisiUsia.map(k => (
                  <span key={k.label} className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${k.color}`} />
                    {k.label} <span className="font-bold text-stone-700">{k.persen}%</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Tabel Warga & Mutasi */}
        <div className="bg-white/80 rounded-3xl border border-stone-200/80 overflow-hidden">
          <div className="p-4 border-b border-stone-200/80 flex flex-col xl:flex-row gap-3 xl:items-center">
            <form className="relative flex-1 min-w-0" onSubmit={submitData}>
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
              <input value={data.search} onChange={e => setData('search', e.target.value)} type="search" placeholder="Cari NIK, KK, atau Nama..." aria-label="Cari penduduk" className="w-full pl-9 pr-9 py-2.5 bg-white border border-stone-200 rounded-xl text-xs font-semibold placeholder-stone-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition [&::-webkit-search-cancel-button]:appearance-none" />
              {data.search && (
                <button
                  onClick={() => setData('search', '')}
                  type="button"
                  aria-label="Hapus pencarian"
                  className="absolute top-1/2 -translate-y-1/2 right-2 p-1 rounded-md text-stone-400 hover:text-primary hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  <X className='w-3.5 h-3.5' />
                </button>
              )
              }
            </form>

            <div className="flex gap-1 overflow-x-auto scrollbar-thin bg-stone-100 p-1 rounded-xl text-xs font-bold shrink-0">
              {['Semua', 'Ada', 'Pindah', 'Datang', 'Meninggal'].map((tab, index) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={filterMutasi === tab}
                  onClick={() => {
                    index === 0 ? router.get(link(link().current()), undefined, {
                      preserveState: true,
                      replace: true,
                    }) : router.get(link(link().current()), { tabfilter: tab }, {
                      preserveState: true,
                      replace: true,
                      onBefore: _ => setIsLoading(true),
                      onFinish: _ => setIsLoading(false)
                    })
                    setFilterMutasi(tab)
                  }}
                  className={`flex-1 xl:flex-none px-3 py-1.5 rounded-lg whitespace-nowrap transition cursor-pointer ${filterMutasi === tab ? 'bg-white text-primary shadow-sm' : 'text-stone-500 hover:text-stone-800'}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 xl:flex items-center gap-2 shrink-0">
              <button type="button" className="px-3 py-2.5 border border-stone-200 bg-white text-stone-600 rounded-xl text-xs font-bold hover:bg-stone-50 flex items-center justify-center gap-1.5 cursor-pointer transition"><Download className="w-4 h-4" /> Ekspor</button>
              <button type="button" onClick={() => { setModalMode('mutasi'); setIsModalOpen(true); }} className="px-3 py-2.5 border border-amber-300 text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition whitespace-nowrap"><UserMinus className="w-4 h-4" /> Catat Mutasi</button>
              <button type="button" onClick={() => { setModalMode('tambah'); setIsModalOpen(true); }} className="px-3 py-2.5 bg-primary hover:bg-primary/85 text-bg rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition shadow-sm shadow-primary/20 whitespace-nowrap"><UserPlus className="w-4 h-4" /> Penduduk</button>
            </div>
          </div>

          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-left text-sm text-stone-600">
              <thead className="bg-stone-50/80 text-[11px] uppercase tracking-wider text-stone-500 font-bold border-b border-stone-200/80">
                <tr>
                  <th className="px-4 py-3 whitespace-nowrap">Identitas Warga</th>
                  <th className="px-4 py-3 whitespace-nowrap">No. KK</th>
                  <th className="px-4 py-3 whitespace-nowrap">L/P</th>
                  <th className="px-4 py-3 whitespace-nowrap">TTL</th>
                  <th className="px-4 py-3 whitespace-nowrap">RT/RW</th>
                  <th className="px-4 py-3 whitespace-nowrap">Status Mutasi</th>
                  <th className="px-4 py-3 whitespace-nowrap text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {processing || isLoading ? <LoadingSearch title='Mencari Data Penduduk...' subTitle="Mohon tunggu sebentar, sistem sedang mencocokkan Nama atau NIK yang Anda masukkan." /> : kependudukan?.data.length > 0 ? kependudukan?.data.map((value, index) => <tr key={index} className="hover:bg-primary/5 transition">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-extrabold text-xs shrink-0">
                        {value.nama_lengkap?.charAt(0)?.toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-stone-800 whitespace-nowrap">{value.nama_lengkap}</div>
                        <div className="text-[11px] text-stone-400 font-mono">NIK: {value.nik}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-stone-700 font-mono text-xs">{value.no_kk}</td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex w-7 h-7 items-center justify-center rounded-lg bg-stone-100 text-stone-700 text-xs font-bold">{value.jenis_kelamin}</span>
                  </td>
                  <td className="px-4 py-3.5 text-xs whitespace-nowrap">{value.tempat_lahir}, {value.tanggal_lahir}</td>
                  <td className="px-4 py-3.5 text-xs whitespace-nowrap">{value.rt_rw}</td>
                  <td className="px-4 py-3.5">{getStatusBadge(value.status_mutasi)}</td>
                  <td className="px-4 py-3.5 text-center">
                    <ActionKependudukan value={value} />
                  </td>
                </tr>
                ) :
                  <tr>
                    <td colSpan={7} className="py-14 px-4 text-center">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-1">
                          <UserX className="w-7 h-7" />
                        </div>
                        <p className="font-bold text-stone-700 text-sm">Data warga tidak ditemukan</p>
                        <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
                          Belum ada data kependudukan yang tersimpan atau tidak ada hasil yang cocok dengan pencarian Anda.
                        </p>
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

          {/* paginate(10) di controller: data per halaman maksimal 10, jadi pakai total */}
          {kependudukan?.total > 10 && (
            <div className="p-3 border-t border-stone-200/80">
              <Pagination Links={kependudukan.links} total={kependudukan.total} />
            </div>
          )}
        </div>

        <AnimatePresence>
          {isModalOpen && (
            <TambahPenduduk key={modalMode} modalMode={modalMode} setIsModalOpen={setIsModalOpen} allKependudukan={allKependudukan}/>
          )}
        </AnimatePresence>
      </div>
    </Deferred>
  );
})

export default SubPageKependudukan;
