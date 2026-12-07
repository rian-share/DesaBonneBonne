import { AlertCircle, CheckCircle2, Clock, Loader, Mail, MailX, RefreshCw } from 'lucide-react';
import useKirimEmailPengaduan from '../hooks/useKirimEmailPengaduan';
import { statusEmailPengaduan } from '../utils/objek_helper_pengaduan';
import { formatTanggal } from './cardPengaduan';

const StatusEmailPengaduan = ({ item }) => {
    const { submit, processing } = useKirimEmailPengaduan();
    const state = statusEmailPengaduan(item);
    if (!state) return null;

    const tombol = (label, className) => (
        <button
            type="button"
            disabled={processing}
            onClick={() => submit(item.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0 ${className}`}
        >
            <RefreshCw className={`w-3 h-3 ${processing ? 'animate-spin' : ''}`} />
            <span>{processing ? 'Mengirim...' : label}</span>
        </button>
    );

    return (
        <div className="px-5 pb-4">
            {state === 'terkirim' && (
                <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200/80 text-[11px] font-bold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Email status "{item.email_status_terkirim}" terkirim · {formatTanggal(item.email_sent_at)}</span>
                </div>
            )}
            {state === 'gagal' && (
                <div className="pl-3 pr-1.5 py-1.5 rounded-xl bg-rose-50 border border-rose-200/80 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-rose-600 flex items-center gap-1 min-w-0" title={item.email_error}>
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Gagal kirim email ke pelapor</span>
                    </span>
                    {tombol('Coba Kirim Lagi', 'bg-rose-600 hover:bg-rose-700 text-white')}
                </div>
            )}
            {state === 'belum' && (
                <div className="pl-3 pr-1.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-amber-700 flex items-center gap-1 min-w-0">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Status terbaru belum dikirim ke email pelapor</span>
                    </span>
                    {tombol('Kirim Notifikasi', 'bg-primary hover:opacity-90 text-bg')}
                </div>
            )}
            {state === 'mengirim' && (
                <div className="px-3 py-2 rounded-xl bg-sky-50 border border-sky-200/80 text-[11px] font-bold text-sky-700 flex items-center gap-1.5">
                    <Loader className="w-3.5 h-3.5 shrink-0 animate-spin" />
                    <span>Sedang mengirim email ke pelapor, muat ulang halaman untuk melihat hasilnya</span>
                </div>
            )}
            {state === 'tanpa_email' && (
                <div className="px-3 py-2 rounded-xl bg-stone-50 border border-stone-200/80 text-[11px] font-bold text-stone-500 flex items-center gap-1.5">
                    <MailX className="w-3.5 h-3.5 shrink-0" />
                    <span>Pelapor tidak mencantumkan email, notifikasi tidak dikirim</span>
                </div>
            )}
        </div>
    );
};

// penanda kecil di kartu daftar: hanya untuk keadaan yang perlu tindakan admin
export const PenandaEmailKartu = ({ item }) => {
    const state = statusEmailPengaduan(item);
    if (state === 'gagal') return (
        <span className="flex items-center gap-1 text-rose-600"><AlertCircle className="w-3.5 h-3.5" /> Email gagal</span>
    );
    if (state === 'belum') return (
        <span className="flex items-center gap-1 text-amber-700"><Mail className="w-3.5 h-3.5" /> Email belum dikirim</span>
    );
    return null;
};
export default StatusEmailPengaduan;
