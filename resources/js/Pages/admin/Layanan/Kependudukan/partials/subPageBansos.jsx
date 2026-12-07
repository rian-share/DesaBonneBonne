import React from 'react';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import {
  HeartHandshake, CheckCircle2, AlertCircle, FileSpreadsheet,
  Layers, Users
} from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import PenerimaBansosTable from '../../../../../features/bansos/components/penerimaBansosTable';
import FormBansos from '../../../../../features/bansos/layouts/formBansos';
import ProgramsTable from '../../../../../features/bansos/components/programsTable';
import SkeletonBansos from '../../../../../features/bansos/components/skeletonBansos';
import { Deferred } from '@inertiajs/react'
import IconSelectionBansos from '../../../../../features/bansos/components/iconSelectionBansos';
const Statistik = ({ label, nilai }) => (
  <div className="px-4 py-3 text-center">
    <dd className="text-2xl font-black tabular-nums">{nilai}</dd>
    <dt className="text-[11px] font-semibold text-bg/75 leading-tight">{label}</dt>
  </div>
);

const SubPageBansos = React.memo(({ programs, penerima_bansos, ringkasanBansos, allKependudukan, allPenerimaBansos }) => {
  const [activeTab, setActiveTab] = useState('beneficiaries'); // 'beneficiaries' | 'programs'
  const [isFormOpen, setIsFormOpen] = useState({});
  const r = ringkasanBansos;
  // tahun kartu program = tahun strip ringkasan (Bansos_Programs::tahunAktif), agar keduanya selalu sinkron
  const program = (programs ?? []).filter((v) => Number(v.tahun) === r?.tahun);

  const tabs = [
    { key: 'beneficiaries', label: 'Penerima & Usulan Warga', Icon: Users },
    { key: 'programs', label: 'Program Bansos', Icon: Layers, count: programs?.length },
  ];

  return (
    <Deferred data={['programs', 'penerima_bansos', 'ringkasanBansos', 'allPenerimaBansos']} fallback={<SkeletonBansos />}>
      <div className="space-y-4 mt-2 text-stone-800">
        <Head title='Layanan Bansos Admin' />

        {/* Strip ringkasan: lebar penuh, tingginya tetap berapa pun jumlah program */}
        <div className="relative overflow-hidden bg-primary text-bg rounded-3xl p-5 sm:p-6 shadow-sm shadow-stone-900/10">
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-bg/10 pointer-events-none" aria-hidden="true" />
          <div className="absolute -bottom-20 left-1/3 w-40 h-40 rounded-full bg-bg/5 pointer-events-none" aria-hidden="true" />
          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex w-14 h-14 shrink-0 rounded-2xl bg-bg/15 ring-1 ring-bg/20 items-center justify-center">
                <HeartHandshake className="w-7 h-7" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-bg/80">
                  Total KK Penerima Bansos{r ? ` · ${r.tahun}` : ''}
                </p>
                <p className="text-4xl sm:text-5xl font-black tracking-tight tabular-nums leading-tight">
                  {r?.kk_penerima ?? 0} <span className="text-lg font-bold text-bg/80">KK</span>
                </p>
                <p className="text-xs text-bg/80">
                  {r ? `${r.total_kk ? Math.round((r.kk_penerima / r.total_kk) * 100) : 0}% dari ${r.total_kk} KK desa · status Terdaftar` : 'Belum ada program bansos'}
                </p>
              </div>
            </div>
            <dl className="grid grid-cols-3 divide-x divide-bg/20 rounded-2xl bg-bg/10 ring-1 ring-bg/15 lg:min-w-[26rem]">
              <Statistik label="Penerimaan terdaftar" nilai={r?.total_penerima ?? 0} />
              <Statistik label="Program" nilai={r?.program ?? 0} />
              <Statistik label="Menunggu penetapan" nilai={r?.menunggu ?? 0} />
            </dl>
          </div>
        </div>

        {/* Kartu per program: grid sendiri, program baru cukup menambah baris */}
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {program.length > 0 ? program.map(
              (v, i) => (
                <div key={v?.id ?? i} className="p-5 rounded-3xl bg-white/80 border border-stone-200/80 flex flex-col justify-between gap-4 hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400 leading-snug line-clamp-2" title={v?.nama_program}>
                      {`Penerima ${v?.nama_program}`}
                    </p>
                    <IconSelectionBansos bansos={v.nama_program.toUpperCase().split(' ')[0]} />
                  </div>
                  <div>
                    <p className="text-3xl font-black tracking-tight tabular-nums">{v?.penerima_bansos.length}</p>
                    <p className="text-[11px] text-stone-400 mt-0.5">{v.kuota ? `Kuota Penerima ${v.kuota}` : `Tidak Memiliki Batas Kuota`}</p>
                  </div>
                </div>
              )
            ) : (
              <div className="col-span-full p-8 rounded-3xl bg-white/80 border border-dashed border-stone-300/80 flex flex-col items-center justify-center text-center gap-2 min-h-44">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <Layers className="w-6 h-6" />
                </div>
                <p className="text-xs font-bold text-stone-600">Belum ada program bansos tahun ini</p>
              </div>
            )}
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex">
          <div className="inline-flex gap-1 p-1 bg-stone-100 rounded-2xl overflow-x-auto scrollbar-thin max-w-full">
            {tabs.map(({ key, label, Icon, count }) => {
              const isActive = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(key)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${isActive
                    ? 'bg-primary text-bg shadow-sm shadow-primary/20'
                    : 'text-stone-500 hover:text-stone-800 hover:bg-white/70'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                  {count !== undefined && (
                    <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold tabular-nums ${isActive ? 'bg-bg/20 text-bg' : 'bg-primary/10 text-primary'}`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {activeTab === 'beneficiaries' && (
          <PenerimaBansosTable allKependudukan={allKependudukan} setIsFormOpen={setIsFormOpen} penerima_bansos={penerima_bansos} programs={programs} />
        )}

        {/* TAB 2: KELOLA PROGRAM BANSOS (bansos_programs) */}
        {activeTab === 'programs' && (
          <ProgramsTable setIsFormOpen={setIsFormOpen} programs={programs} />
        )}

        {/* Modal Usul Bansos */}
        <AnimatePresence>
          {Object.hasOwn(isFormOpen, 'title') && (
            <FormBansos
              key="modalUsulan"
              setIsFormOpen={setIsFormOpen}
              title={isFormOpen.title}
              subTitle={isFormOpen.subTitle}
              tabActive={isFormOpen.tabActive}
            />
          )}
        </AnimatePresence>
      </div>
    </Deferred>
  );
});

export default SubPageBansos;
