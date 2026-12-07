import { useForm } from '@inertiajs/react';
import {
    Check,
    ShieldCheck,
    MessageCircle,
    UserCheck,
    FileText
} from 'lucide-react';
import { useVerifikasi_Pelayanan } from '../hooks/handle_management_penyuratan';
import LoadingSubmit from '../../../components/loadingSubmit';
export default function VerifikasiSurat({
    setIsOpenForm,
    value = undefined
}) {
    const {data:val} = value;
    const {data, setData, processing, submit } = useVerifikasi_Pelayanan(val?.id, setIsOpenForm);
    return (
        <form
            onSubmit={submit}
            className="flex-1 overflow-hidden flex flex-col bg-bg text-stone-800"
        >
            <div className="flex-1 relative overflow-y-auto scrollbar-thin p-6 space-y-4">
                {processing && <LoadingSubmit />}
                {value && (
                    <div className="p-4 rounded-2xl bg-white border border-stone-200/90 space-y-2.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-bold text-primary">
                                <FileText className="w-3.5 h-3.5" />
                                {val?.jenis_surat?.nama_surat || 'Pengajuan Surat'}
                            </span>
                            <span className="font-mono font-bold text-stone-500">
                                {val.nomor_pengajuan}
                            </span>
                        </div>

                        <div className="pt-2 border-t border-stone-100 flex items-center gap-2 text-stone-700">
                            <UserCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                            <span>
                                <span className="font-bold">{val.penduduk?.nama_lengkap || '-'}</span>{' '}
                                <span className="font-mono text-stone-500">
                                    (NIK: {val.penduduk?.nik || '-'})
                                </span>
                            </span>
                        </div>
                    </div>
                )}

                <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 text-xs text-stone-700 leading-relaxed space-y-1.5">
                    <p className="font-bold text-primary flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Konfirmasi Kelengkapan Berkas</span>
                    </p>
                    <p>
                        Status pengajuan akan berubah menjadi {' '}
                        <span className="font-bold">Diverifikasi Pelayanan</span> dan sistem akan otomatis mengirimkan tautan paraf ke WhatsApp Sekretaris Desa.
                    </p>
                </div>

                <label className="p-3.5 rounded-2xl bg-white border border-stone-200/90 flex items-center justify-between gap-3 cursor-pointer hover:border-primary/40 transition">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                            <MessageCircle className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-stone-800">
                                Kirim Link Paraf ke WhatsApp Sekdes
                            </p>
                            <p className="text-[11px] text-stone-400">
                                Sekretaris Desa dapat langsung memaraf lewat tautan WA
                            </p>
                        </div>
                    </div>

                    <input
                        type="checkbox"
                        checked={data.kirim_wa_sekdes}
                        onChange={(e) => setData('kirim_wa_sekdes', e.target.checked)}
                        className="w-4 h-4 accent-primary rounded cursor-pointer"
                    />
                </label>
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
                    <Check className="w-4 h-4" />
                    <span>{processing ? 'Memproses...' : 'Verifikasi & Kirim WA'}</span>
                </button>
            </div>
        </form>
    );
}