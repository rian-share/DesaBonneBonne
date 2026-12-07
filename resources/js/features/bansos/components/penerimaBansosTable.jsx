import React from 'react';
import { useState } from 'react';
import {
    Plus,
    FolderSearch,
} from 'lucide-react';
import NoDataState from '../../../components/noDataState';
import CostomeFilterPenerimaProgram from './customeFilterPenerimaProgram';
import { route as link } from 'ziggy-js';
import { router, usePage } from '@inertiajs/react';
import LoadingSearch from '../../../components/loadingSearch';
import Pagination from '../../../components/pagination';
import InputSearchCostome from '../../../components/inputSearchCostome';
import useSearchPenerimaBansos from '../hooks/searchPenerimaBansos';
import PredikShareUi from '../../../components/predikShareUi';
import ChangePenetapanUi from './changePenetapan';
import UpdatePenerimaBansos from './updatePenerimaBansos';
import usePredikShare from '../../../Hooks/predikShare';
const PenerimaBansosTable = React.memo(({ setIsFormOpen, penerima_bansos, programs, allKependudukan }) => {
    const [selectedFilter, setSelectedFilter] = useState('semua');
    const [isOpenSelect, setIsOpenSelect] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const { data, setData, subMit } = useSearchPenerimaBansos(setIsLoading)
    const handlerFilter = v => router.get(link(link().current()), { penerima_bansos_filter: v }, { preserveState: true, replace: true, onBefore: _ => {
        setIsLoading(true);
        setIsOpenSelect(false);
    }, onFinish: _ => setIsLoading(false), only: ['programs', 'penerima_bansos', 'allPenerimaBansos', 'flash'] })
    const dataPredik = usePredikShare(allKependudukan, data.search_penerima_bansos);
    console.log(penerima_bansos)
    const getStatusBansosBadge = (status) => {
        switch (status) {
            case 'Usulan':
                return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/60 inline-flex items-center">Usulan</span>;
            case 'Layak':
                return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/60 inline-flex items-center">Layak</span>;
            case 'Terdaftar':
                return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60 inline-flex items-center">Terdaftar</span>;
            default:
                return null;
        }
    };

    return (<div className="bg-white animate-fadeIn rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 sm:gap-4">
            <form className="relative flex-1 w-full min-w-0" onSubmit={subMit}>
                <InputSearchCostome data={data.search_penerima_bansos} setData={e => setData('search_penerima_bansos', e.target.value)} clearData={() => setData('search_penerima_bansos', '')} />
                {(dataPredik.length > 0 && !dataPredik.includes(data.search_penerima_bansos)) && <PredikShareUi predictive_value={dataPredik} setData={v => setData('search_penerima_bansos', v)} />}
            </form>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
                <CostomeFilterPenerimaProgram isOpenSelect={isOpenSelect} setIsOpenSelect={setIsOpenSelect} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} programs={programs} handlerFilter={handlerFilter} />
                <button
                    type="button"
                    onClick={() => setIsFormOpen({
                        tabActive: 'tambahUsulan',
                        title: '   Usulkan Calon Penerima Bansos',
                        subTitle: '    Pengajuan data warga calon penerima bantuan sosial untuk proses verifikasi desa'
                    })}
                    className="w-full sm:w-auto px-4 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer shadow-sm shadow-primary/20 whitespace-nowrap shrink-0"
                >
                    <Plus className="w-4 h-4" />
                    <span>Usulkan Penerima</span>
                </button>
            </div>
        </div>

        <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50/80 text-slate-700 font-semibold border-b border-slate-100">
                    <tr>
                        <th className="py-3.5 px-4 sm:px-5">No KK & Nik</th>
                        <th className="py-3.5 px-4 sm:px-5">Nama Penerima</th>
                        <th className="py-3.5 px-4 sm:px-5">Program Bansos</th>
                        <th className="py-3.5 px-4 sm:px-5">Skor Kelayakan</th>
                        <th className="py-3.5 px-4 sm:px-5">Alasan Usulan</th>
                        <th className="py-3.5 px-4 sm:px-5 text-center">Status</th>
                        <th className="py-3.5 px-4 sm:px-5 text-center">Aksi</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {isLoading ? <LoadingSearch title='Memproses Pencarian Data' subTitle='Sistem sedang mencocokkan kata kunci pencarian dengan daftar penerima bantuan sosial. Mohon tunggu sejenak.' /> : penerima_bansos.data.length > 0 ? penerima_bansos.data.reduce((itemAcu, itemCur) => {
                        itemAcu.push((<tr key={itemCur?.id} className="hover:bg-slate-50/60 transition-colors">
                            <td className="py-4 px-4 sm:px-5">
                                <div className="font-semibold text-slate-900">KK: {itemCur?.penduduk?.no_kk}</div>
                                <div className="text-xs text-slate-400 mt-0.5">NIK: {itemCur?.penduduk?.nik} | RT/RW: {itemCur?.penduduk.rt_rw}</div>
                            </td>
                            <td className="py-4 px-4 sm:px-5 font-medium text-slate-800 whitespace-nowrap">
                                {itemCur?.penduduk?.nama_lengkap}
                            </td>
                            <td className="py-4 px-4 sm:px-5 font-medium text-slate-800 whitespace-nowrap">
                                {itemCur?.bansos_program.nama_program}
                                <span className="block text-xs font-normal text-slate-400">{itemCur?.bansos_program.sumber_dana}</span>
                            </td>
                            <td className="py-4 px-4 sm:px-5 whitespace-nowrap">
                                <span className="font-bold text-emerald-600 text-base">{itemCur?.skor_kelayakan ?? '-'}</span>
                                <span className="text-xs text-slate-400"> / 100</span>
                            </td>
                            <td className="py-4 px-4 sm:px-5 text-xs text-slate-500 max-w-xs truncate" title={itemCur?.alasan_usulan}>
                                {itemCur?.alasan_usulan}
                            </td>
                            <td className="py-4 px-4 sm:px-5 text-center whitespace-nowrap relative">
                                <ChangePenetapanUi item={itemCur} id={itemCur?.id} />
                            </td>
                            <td className="py-4 px-4 sm:px-5 text-center whitespace-nowrap relative">
                                <UpdatePenerimaBansos penerima_bansos={itemCur} />
                            </td>
                        </tr>))
                        return itemAcu
                    }, []) : <NoDataState title={'Data Penerima Bansos Tidak Ditemukan'} body={'Tidak ada data penerima yang sesuai dengan kata kunci pencarian atau filter Anda. Jika tidak sedang melakukan pencarian, belum ada data penduduk yang dialokasikan ke dalam program bantuan.'} Icon={FolderSearch} />}
                </tbody>
            </table>
            {penerima_bansos.data.length > 10 && < Pagination Links={penerima_bansos.links} total={penerima_bansos.data.length} />}
        </div>
    </div>)
});
export default PenerimaBansosTable