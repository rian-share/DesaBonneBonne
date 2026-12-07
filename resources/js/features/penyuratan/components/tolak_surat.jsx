import { XCircle, MessageSquareWarning } from 'lucide-react';
import { useTolakPengajuan } from '../hooks/handle_management_penyuratan';
import LoadingSubmit from '../../../components/loadingSubmit';
import ErrorLabels from '../../../components/errorLabels';
export default function TolakSurat({ setIsOpenForm, value }) {
    const submit = (e) => e.preventDefault();
    const {handlerDelete, processing, data, setData, errors} = useTolakPengajuan(setIsOpenForm, value)
    return (
        <form
            onSubmit={handlerDelete}
            className="flex-1 overflow-hidden flex flex-col bg-bg text-stone-800"
        >
            <div className="flex-1 relative overflow-y-auto scrollbar-thin p-6 space-y-4">
                {processing && <LoadingSubmit />}
                <div className="space-y-1.5">
                    <label htmlFor="alasan_penolakan" className="text-xs font-bold gap-1 items-center text-stone-500 flex">
                        Alasan Penolakan
                        <MessageSquareWarning className='w-4 h-4 text-stone-500' />
                    </label>
                    <textarea
                        id="alasan_penolakan"
                        rows={5}
                        required
                        value={data.alasan_penolakan}
                        onChange={(e) => setData('alasan_penolakan', e.target.value)}
                        placeholder="Tuliskan alasan penolakan pengajuan surat..."
                        className="w-full p-2 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                    />
                    {errors.alasan_penolakan && <ErrorLabels error={errors.alasan_penolakan} />}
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
                <buttonp
                    type="submit"
                    disabled={processing}
                    className="px-5 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
                >
                    <XCircle className="w-4 h-4" />
                    <span>Tolak Pengajuan</span>
                </buttonp>
            </div>
        </form>
    );
}
