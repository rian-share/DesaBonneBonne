import { Clock, MessageSquareWarning, ShieldCheck, Tag } from 'lucide-react';
import { badgeStatus } from './cardPengaduan';

const tanggal = d => d
    ? new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    : '-';

// kartu hasil cek status untuk tiket pengaduan, gaya disamakan dengan kartu hasil cek surat
export default function HasilCekPengaduan({ data }) {
    return (
        <div className="w-full min-w-0 rounded-2xl border border-stone-200 bg-white p-3 sm:p-4 space-y-3">
            <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <MessageSquareWarning className="w-4.5 h-4.5 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-stone-800 break-words leading-snug">{data.judul}</p>
                        <p className="text-[11px] font-semibold text-stone-400 break-all">{data.nomor_tiket}</p>
                    </div>
                </div>
                <span className={`self-start px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 whitespace-nowrap ${badgeStatus(data.status)}`}>
                    {data.status}
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-stone-100 text-xs">
                <div className="min-w-0">
                    <p className="text-stone-400 font-semibold flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5 shrink-0" /> Kategori
                    </p>
                    <p className="font-bold text-stone-700 break-words">{data.kategori}</p>
                </div>
                <div className="min-w-0">
                    <p className="text-stone-400 font-semibold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 shrink-0" /> Tanggal Pengaduan
                    </p>
                    <p className="font-bold text-stone-700 break-words">{tanggal(data.created_at)}</p>
                </div>
            </div>

            {data.tanggapan_admin ? (
                <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 space-y-1 text-xs">
                    <p className="font-bold text-primary flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" /> Tanggapan Petugas
                    </p>
                    <p className="text-stone-700 leading-relaxed whitespace-pre-line break-words">{data.tanggapan_admin}</p>
                    <p className="text-[11px] text-stone-400">Ditanggapi {tanggal(data.responded_at)}</p>
                </div>
            ) : (
                <p className="text-[11px] text-stone-400">Belum ada tanggapan dari petugas. Silakan cek kembali secara berkala.</p>
            )}
        </div>
    );
}
