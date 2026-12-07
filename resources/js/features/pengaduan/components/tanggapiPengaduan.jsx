import { useState } from 'react';
import { ChevronDown, CircleDot, MessageSquareReply, Send } from 'lucide-react';
import SelectedropDown from '../../../components/selectedDropDown';
import ErrorLabels from '../../../components/errorLabels';
import LoadingSubmit from '../../../components/loadingSubmit';
import useTanggapiPengaduan from '../hooks/useTanggapiPengaduan';
import { STATUS_PENGADUAN } from '../utils/objek_helper_pengaduan';

const TanggapiPengaduan = ({ setIsOpenForm, value }) => {
    const { data, setData, processing, errors, submit } = useTanggapiPengaduan(setIsOpenForm, value);
    const [showDropdown, setShowDropdown] = useState(false);

    return (
        <form
            onSubmit={e => {
                e.preventDefault();
                submit();
            }}
            onClick={_ => setShowDropdown(false)}
            className="flex-1 min-h-0 flex flex-col bg-bg text-stone-800"
        >
            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin p-6 space-y-5 relative">
                {processing && <LoadingSubmit />}
                <div className="space-y-1.5">
                    <span className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        Status Pengaduan <span className="text-rose-500">*</span>
                    </span>
                    <div className="relative"
                        onClick={e => {
                            e.stopPropagation();
                            setShowDropdown(!showDropdown);
                        }}
                    >
                        <div className="relative">
                            <input
                                readOnly
                                required
                                aria-label="Status pengaduan"
                                value={data.status}
                                className="w-full bg-stone-50 border pl-9 pr-9 py-2.5 border-stone-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-stone-800 cursor-pointer select-none"
                            />
                            <CircleDot className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <ChevronDown className={`w-4 h-4 text-stone-400 ${showDropdown ? '' : '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none`} />
                        </div>
                        <SelectedropDown
                            OPTIONS={STATUS_PENGADUAN}
                            setValue={v => setData('status', v)}
                            value={data.status}
                            showDropDown={showDropdown}
                            Icon={CircleDot}
                        />
                    </div>
                    {errors.status && <ErrorLabels error={errors.status} />}
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="tanggapan_admin" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        Tanggapan untuk Pelapor {data.status !== 'Menunggu' && <span className="text-rose-500">*</span>}
                    </label>
                    <div className="relative">
                        <textarea
                            id="tanggapan_admin"
                            rows={6}
                            required={data.status !== 'Menunggu'}
                            value={data.tanggapan_admin}
                            onChange={e => setData('tanggapan_admin', e.target.value)}
                            placeholder="Contoh: Laporan sudah kami teruskan ke Kaur Pembangunan, perbaikan dijadwalkan minggu depan."
                            className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition resize-none"
                        />
                        <MessageSquareReply className="w-4 h-4 text-stone-400 absolute left-3 top-3 pointer-events-none" />
                    </div>
                    <p className="text-[11px] text-stone-400">
                        Tanggapan wajib diisi jika status diubah menjadi Diproses, Selesai, atau Ditolak.
                    </p>
                    {errors.tanggapan_admin && <ErrorLabels error={errors.tanggapan_admin} />}
                </div>
            </div>

            <div className="p-4 px-6 border-t border-stone-200/80 flex items-center justify-end gap-2 shrink-0 bg-bg">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    className="px-4 py-2.5 rounded-xl bg-stone-200 hover:bg-stone-300/80 text-stone-700 text-xs font-bold transition cursor-pointer"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={processing}
                    className="px-5 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
                >
                    <Send className="w-4 h-4" />
                    <span>Simpan Tanggapan</span>
                </button>
            </div>
        </form>
    );
};
export default TanggapiPengaduan;
