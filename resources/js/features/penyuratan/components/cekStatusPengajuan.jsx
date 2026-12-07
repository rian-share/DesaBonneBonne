import { Search, Hash, FileText, Clock, Info } from 'lucide-react';
import { useRef, useState } from 'react';
import { useCekStatusPengajuan } from '../hooks/handle_management_penyuratan';
import LoadingSearchCard from '../../../components/loadingSearchCard';
import Toast from '../../../components/toas';
import { usePage } from '@inertiajs/react';
import HasilCekPengaduan from '../../pengaduan/components/hasilCekPengaduan';
const STATUS_BADGE = {
    Pending: 'bg-amber-100 text-amber-700',
    Diverifikasi_Pelayanan: 'bg-sky-100 text-sky-700',
    Diparaf: 'bg-indigo-100 text-indigo-700',
    Disetujui: 'bg-emerald-100 text-emerald-700',
    Ditolak: 'bg-red-100 text-red-700',
};
export default function CekStatusPengajuan({ setIsOpenForm, value }) {
    const hasil = useRef(null);
    const {status = false, message = ''} = usePage().props?.flash || {};
    const [showToast, setShowToast] = useState(false);
    const handlerShowToast = _ => {
        if(status){
            return <Toast 
            key={'success'}
            message={message}
            onClose={_ => setShowToast(false)}
            show={showToast}
            className='top-0 left-1/2 -translate-x-1/2'
            type='success'            
            />
        }else{
            return <Toast 
            key={'error'}
            message={message}
            onClose={_ => setShowToast(false)}
            show={showToast}
            type='error'            
            className='top-0 left-1/2 -translate-x-1/2'
            />
        }
    }
    const {processing, submit, data, setData, errors} = useCekStatusPengajuan(hasil, setShowToast);
    return (
        <form
            onSubmit={submit}
            className="flex-1 overflow-hidden flex flex-col bg-bg text-stone-800"
        >
            <div className="flex-1 relative overflow-y-auto scrollbar-thin p-6 space-y-5">
            {handlerShowToast()}
                <div className="space-y-1.5">
                    <label htmlFor="nomor_pengajuan" className="text-xs font-bold gap-1 items-center text-stone-500 flex">
                        Nomor Pengajuan / Tiket Pengaduan
                        <Hash className="w-4 h-4 text-stone-500" />
                    </label>
                    <div className="relative">
                        <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            id="nomor_pengajuan"
                            type="text"
                            required
                            value={data.nomor_pengajuan}
                            onChange={e => setData('nomor_pengajuan', e.target.value)}
                            autoComplete="off"
                            placeholder="Contoh: REG-20261201-AB12 atau ADU-20261201-K7QX2M"
                            className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 uppercase tracking-wide focus:outline-none focus:border-stone-400 focus:bg-white transition"
                        />
                    </div>
                    <p className="text-[11px] text-stone-400 flex items-center gap-1">
                        <Info className="w-3.5 h-3.5" />
                        Gunakan nomor pengajuan surat (REG-...) atau nomor tiket pengaduan (ADU-...).
                    </p>
                </div>

                {processing ? <LoadingSearchCard /> : hasil.current?.jenis === 'pengaduan' ? (
                    <HasilCekPengaduan data={hasil.current} />
                ) : hasil.current ? (
                    <div className="w-full min-w-0 rounded-2xl border border-stone-200 bg-white p-3 sm:p-4 space-y-3">
                        <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3">
                            <div className="flex items-start gap-2.5 min-w-0">
                                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                    <FileText className="w-4.5 h-4.5 text-primary" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-bold text-stone-800 break-words leading-snug">{hasil.current?.jenis_surat?.nama_surat}</p>
                                    <p className="text-[11px] font-semibold text-stone-400 break-all">{hasil.current?.nomor_pengajuan}</p>
                                </div>
                            </div>
                            <span className={`self-start px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 whitespace-nowrap ${STATUS_BADGE[hasil.current?.status] ?? 'bg-stone-100 text-stone-600'}`}>
                                {hasil.current?.status?.replace('_', ' ')}
                            </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-stone-100 text-xs">
                            <div className="min-w-0">
                                <p className="text-stone-400 font-semibold">Nama Pemohon</p>
                                <p className="font-bold text-stone-700 break-words">{hasil.current?.pemohon?.nama_lengkap ?? hasil.current?.penduduk?.nama_lengkap}</p>
                            </div>
                            <div className="min-w-0">
                                <p className="text-stone-400 font-semibold flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5 shrink-0" /> Tanggal Pengajuan
                                </p>
                                <p className="font-bold text-stone-700 break-words">{hasil.current?.created_at
                                    ? new Date(hasil.current.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
                                    : '-'}</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-stone-200 p-6 flex flex-col items-center text-center gap-2">
                        <div className="w-11 h-11 rounded-2xl bg-stone-100 flex items-center justify-center">
                            <Search className="w-5 h-5 text-stone-400" />
                        </div>
                        <p className="text-xs font-bold text-stone-500">Belum ada pencarian</p>
                        <p className="text-[11px] text-stone-400 max-w-xs">
                            Masukkan nomor pengajuan surat atau nomor tiket pengaduan, lalu tekan tombol Cek Status.
                        </p>
                    </div>
                )}
            </div>

            <div className="p-4 px-6 border-t border-stone-200/80 flex items-center justify-end gap-2 shrink-0 bg-bg">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    className="px-4 py-2.5 rounded-xl bg-stone-200 hover:bg-stone-300/80 text-stone-700 text-xs font-bold transition cursor-pointer"
                >
                    Tutup
                </button>
                <button
                    type="submit"
                    disabled={processing}
                    className="px-5 disabled:cursor-not-allowed py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
                >
                    <Search className="w-4 h-4" />
                    <span>Cek Status</span>
                </button>
            </div>
        </form>
    );
}
