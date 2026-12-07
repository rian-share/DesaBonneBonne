import {
    Clock,
    EyeOff,
    ImageOff,
    Mail,
    MapPin,
    MessageSquareReply,
    Phone,
    ShieldCheck,
    Tag,
    Trash2,
    User,
} from 'lucide-react';
import { badgeStatus, formatTanggal } from './cardPengaduan';
import StatusEmailPengaduan from './statusEmailPengaduan';

const Baris = ({ Icon, label, children }) => (
    <div className="min-w-0">
        <p className="text-stone-400 font-semibold flex items-center gap-1">
            <Icon className="w-3.5 h-3.5 shrink-0" /> {label}
        </p>
        <p className="font-bold text-stone-700 break-words">{children || '-'}</p>
    </div>
);

const DetailPengaduan = ({ inspectedItem: item, setModalAction, setDeleteItem }) => {
    return (
        <div className="bg-white/80 border border-stone-200/80 rounded-3xl overflow-hidden">
            <div className="p-5 space-y-2 border-b border-stone-100">
                <div className="flex items-start justify-between gap-3">
                    <p className="text-[11px] font-mono font-semibold text-stone-400 break-all">{item.nomor_tiket}</p>
                    <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 ${badgeStatus(item.status)}`}>
                        {item.status}
                    </span>
                </div>
                <h2 className="text-base font-extrabold text-stone-800 leading-snug break-words">{item.judul}</h2>
            </div>

            <div className="p-5 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Baris Icon={Tag} label="Kategori">{item.kategori}</Baris>
                    <Baris Icon={Clock} label="Tanggal Masuk">{formatTanggal(item.created_at)}</Baris>
                    {item.is_anonymous ? (
                        <Baris Icon={EyeOff} label="Pelapor">Anonim</Baris>
                    ) : (
                        <>
                            <Baris Icon={User} label="Pelapor">{item.nama_pelapor}</Baris>
                            <Baris Icon={Phone} label="No. Telepon">{item.no_telp}</Baris>
                            <Baris Icon={Mail} label="Email">{item.email}</Baris>
                        </>
                    )}
                    {item.lokasi && <Baris Icon={MapPin} label="Lokasi">{item.lokasi}</Baris>}
                </div>

                <div className="space-y-1.5">
                    <p className="text-stone-400 font-semibold">Isi Pengaduan</p>
                    <p className="p-3 rounded-2xl bg-stone-50 border border-stone-100 text-stone-700 leading-relaxed whitespace-pre-line break-words">
                        {item.isi_pengaduan}
                    </p>
                </div>

                <div className="space-y-1.5">
                    <p className="text-stone-400 font-semibold">Bukti Foto</p>
                    {item.bukti_foto ? (
                        <a href={`/storage/${item.bukti_foto}`} target="_blank" rel="noreferrer" className="block rounded-2xl overflow-hidden border border-stone-200">
                            <img src={`/storage/${item.bukti_foto}`} alt={`Bukti pengaduan ${item.nomor_tiket}`} className="w-full h-48 object-cover hover:opacity-90 transition" />
                        </a>
                    ) : (
                        <div className="p-4 rounded-2xl border border-dashed border-stone-200 flex items-center gap-2 text-stone-400 font-semibold">
                            <ImageOff className="w-4 h-4" /> Tidak ada bukti foto
                        </div>
                    )}
                </div>

                {item.tanggapan_admin && (
                    <div className="p-3.5 rounded-2xl bg-primary/5 border border-primary/20 space-y-1">
                        <p className="font-bold text-primary flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4" /> Tanggapan Desa
                        </p>
                        <p className="text-stone-700 leading-relaxed whitespace-pre-line break-words">{item.tanggapan_admin}</p>
                        <p className="text-[11px] text-stone-400">
                            {item.admin?.nama_operator ?? 'Admin'} · {formatTanggal(item.responded_at)}
                        </p>
                    </div>
                )}
            </div>

            <StatusEmailPengaduan item={item} />

            <div className="p-4 px-5 border-t border-stone-100 flex items-center justify-end gap-2">
                <button
                    type="button"
                    onClick={e => {
                        e.stopPropagation();
                        setDeleteItem(item);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                >
                    <Trash2 className="w-4 h-4" /> Hapus
                </button>
                <button
                    type="button"
                    onClick={() => setModalAction({
                        item,
                        title: 'Tanggapi Pengaduan',
                        body: `${item.nomor_tiket} · ${item.judul}`,
                    })}
                    className="px-5 py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                >
                    <MessageSquareReply className="w-4 h-4" /> {item.tanggapan_admin ? 'Ubah Tanggapan' : 'Tanggapi'}
                </button>
            </div>
        </div>
    );
};
export default DetailPengaduan;
