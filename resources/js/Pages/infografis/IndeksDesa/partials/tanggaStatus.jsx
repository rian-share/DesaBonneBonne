import { motion } from 'framer-motion';
import { formatAngka } from '../../../../features/indeks_desa/utils/indeksDesa';
import { WARNA_STATUS } from './umum';

// 5 tingkatan status (lebar sama agar mudah dibaca) + penanda posisi nilai desa di dalam rentangnya
const TanggaStatus = ({ nilai, status, daftarStatus }) => {
    const i = daftarStatus.findIndex((s) => s.id === status?.id);
    const min = Number(status?.nilai_min ?? 0);
    const max = Number(status?.nilai_max ?? 100);
    const posisi = i < 0 ? 0 : ((i + Math.min(1, Math.max(0, (nilai - min) / (max - min || 1)))) / daftarStatus.length) * 100;
    const berikutnya = daftarStatus[i + 1];

    return (
        <section className="mt-6 rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h2 className="text-lg font-bold text-primary sm:text-xl">Tingkatan Status Desa</h2>
                    <p className="text-sm text-slate-500">Rentang nilai sesuai Pasal 26 Permendesa PDTT No. 9 Tahun 2024</p>
                </div>
                <p className="text-sm text-slate-600">
                    {berikutnya
                        ? <>Butuh <b className="text-slate-900">+{formatAngka(Number(berikutnya.nilai_min) - nilai)} poin</b> menuju <b style={{ color: WARNA_STATUS[berikutnya.peringkat] }}>Desa {berikutnya.nama}</b></>
                        : <b className="text-emerald-700">Sudah berada pada status tertinggi</b>}
                </p>
            </div>

            <div className="relative mt-10 sm:mt-12">
                {/* penanda nilai desa */}
                <motion.div
                    className="absolute -top-9 z-10 -translate-x-1/2"
                    initial={{ left: '0%', opacity: 0 }}
                    whileInView={{ left: `${posisi}%`, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                >
                    <div className="rounded-lg bg-slate-900 px-2 py-0.5 text-xs font-bold text-white tabular-nums shadow">{formatAngka(nilai)}</div>
                    <div className="mx-auto h-0 w-0 border-x-[6px] border-t-[6px] border-x-transparent border-t-slate-900" />
                </motion.div>

                <div className="flex gap-1">
                    {daftarStatus.map((s) => {
                        const aktif = s.id === status?.id;
                        return (
                            <div key={s.id} className="min-w-0 flex-1">
                                <div className={`h-3 rounded-full transition ${aktif ? '' : 'opacity-30'}`} style={{ backgroundColor: WARNA_STATUS[s.peringkat] }} />
                                <p className={`mt-2 truncate text-[11px] font-bold sm:text-sm ${aktif ? 'text-slate-900' : 'text-slate-500'}`} title={s.nama}>{s.nama}</p>
                                <p className="text-[10px] text-slate-400 tabular-nums sm:text-xs">{formatAngka(s.nilai_min)}–{formatAngka(s.nilai_max)}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
export default TanggaStatus;
