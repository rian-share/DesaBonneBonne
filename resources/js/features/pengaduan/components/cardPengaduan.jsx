import { Clock, EyeOff, MapPin, Tag, User } from 'lucide-react';
import { STATUS_PENGADUAN } from '../utils/objek_helper_pengaduan';
import { PenandaEmailKartu } from './statusEmailPengaduan';

export const badgeStatus = status => STATUS_PENGADUAN.find(s => s.value === status)?.badge ?? 'bg-stone-100 text-stone-600';
export const formatTanggal = date => date
    ? new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    : '-';

const CardPengaduan = ({ data_pengaduan, inspectedItem, setActiveItemId }) => {
    return (
        <div className="space-y-3">
            {data_pengaduan.map(item => {
                const isActive = inspectedItem?.id === item.id;
                return (
                    <button
                        key={item.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveItemId(item.id)}
                        className={`w-full text-left p-4 rounded-3xl border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${isActive
                            ? 'bg-white border-primary shadow-md shadow-primary/10'
                            : 'bg-white/80 hover:bg-white border-stone-200/80 hover:-translate-y-0.5 hover:shadow-sm'
                            }`}
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 space-y-1">
                                <p className="text-[11px] font-mono font-semibold text-stone-400 break-all">{item.nomor_tiket}</p>
                                <p className="text-sm font-bold text-stone-800 leading-snug break-words">{item.judul}</p>
                            </div>
                            <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 whitespace-nowrap ${badgeStatus(item.status)}`}>
                                {item.status}
                            </span>
                        </div>

                        <div className="mt-3 pt-3 border-t border-stone-100 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-stone-500 font-semibold">
                            <span className="flex items-center gap-1 min-w-0">
                                <Tag className="w-3.5 h-3.5 text-primary shrink-0" />
                                <span className="truncate">{item.kategori}</span>
                            </span>
                            <span className="flex items-center gap-1">
                                {item.is_anonymous
                                    ? <><EyeOff className="w-3.5 h-3.5 text-primary" /> Anonim</>
                                    : <><User className="w-3.5 h-3.5 text-primary" /> {item.nama_pelapor ?? 'Tanpa nama'}</>}
                            </span>
                            {item.lokasi && (
                                <span className="flex items-center gap-1 min-w-0">
                                    <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                                    <span className="truncate max-w-48">{item.lokasi}</span>
                                </span>
                            )}
                            <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-primary" />
                                {formatTanggal(item.created_at)}
                            </span>
                            <PenandaEmailKartu item={item} />
                        </div>
                    </button>
                );
            })}
        </div>
    );
};
export default CardPengaduan;
