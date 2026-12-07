import { Award, CalendarClock, Gauge, Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { formatAngka, formatTanggal, gayaStatus } from '../utils/indeksDesa';

const Kartu = ({ Icon, label, children }) => (
    <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xs p-5 flex flex-col gap-3 min-h-40">
        <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0">
                <Icon className="w-4 h-4" />
            </span>
            <p className="text-xs font-bold text-stone-500">{label}</p>
        </div>
        {children}
    </div>
);

const RingkasanIndeks = ({ aktif, lalu, status, daftarStatus }) => {
    const selisih = lalu ? aktif.nilai_indeks - lalu.nilai_indeks : null;
    const berikutnya = status && daftarStatus.find(s => s.peringkat === status.peringkat + 1);

    const Tren = selisih > 0 ? TrendingUp : selisih < 0 ? TrendingDown : Minus;
    const warnaTren = selisih > 0 ? 'text-emerald-700 bg-emerald-50' : selisih < 0 ? 'text-rose-700 bg-rose-50' : 'text-stone-600 bg-stone-100';

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <Kartu Icon={Gauge} label={`Nilai Indeks ${aktif.tahun}`}>
                <p className="text-3xl font-black text-stone-900 tracking-tight">
                    {formatAngka(aktif.nilai_indeks)}
                    <span className="text-sm font-bold text-stone-400"> / 100</span>
                </p>
                <div
                    className="w-full bg-stone-100 rounded-full h-2 overflow-hidden mt-auto"
                    role="progressbar"
                    aria-valuenow={aktif.nilai_indeks}
                    aria-valuemin={0}
                    aria-valuemax={100}
                >
                    <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min(100, aktif.nilai_indeks)}%` }} />
                </div>
            </Kartu>

            <Kartu Icon={Award} label="Status Desa">
                <span className={`self-start px-3 py-1 rounded-full text-sm font-black ring-1 ${gayaStatus(status?.peringkat)}`}>
                    Desa {status?.nama ?? '-'}
                </span>
                <p className="text-xs text-stone-500 mt-auto">
                    {berikutnya
                        ? <>Butuh <b className="text-stone-800">+{formatAngka(berikutnya.nilai_min - aktif.nilai_indeks)}</b> poin menuju <b className="text-stone-800">{berikutnya.nama}</b></>
                        : 'Sudah berada pada status tertinggi'}
                </p>
            </Kartu>

            <Kartu Icon={Tren} label="Perubahan Nilai">
                {lalu ? (
                    <>
                        <span className={`self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-black ${warnaTren}`}>
                            <Tren className="w-4 h-4" />
                            {selisih > 0 ? '+' : ''}{formatAngka(selisih)} poin
                        </span>
                        <p className="text-xs text-stone-500 mt-auto">
                            Dibanding tahun {lalu.tahun} ({formatAngka(lalu.nilai_indeks)})
                        </p>
                    </>
                ) : (
                    <p className="text-xs text-stone-500 mt-auto">Belum ada data tahun sebelumnya untuk dibandingkan.</p>
                )}
            </Kartu>

            <Kartu Icon={CalendarClock} label="Sumber Data">
                <p className="text-sm font-bold text-stone-800">Pendataan Indeks Desa Kemendes PDTT</p>
                <p className="text-xs text-stone-500">Permendesa PDTT No. 9 Tahun 2024</p>
                <p className="text-xs text-stone-500 mt-auto">
                    Dimutakhirkan: {formatTanggal(aktif.tanggal_pemutakhiran)}
                </p>
            </Kartu>
        </div>
    );
};

export default RingkasanIndeks;
