import { angka, persen } from '../../../../features/infografis/kartu';

const JumlahPenduduk = ({ ringkasan }) => {
    const { total, kepala_keluarga, L, P } = ringkasan;
    const kartu = [
        { label: 'Total Penduduk', nilai: total, satuan: 'jiwa', ikon: 'bx-group', utama: true },
        { label: 'Kepala Keluarga', nilai: kepala_keluarga, satuan: 'KK', ikon: 'bx-home-heart' },
        { label: 'Laki-Laki', nilai: L, satuan: 'jiwa', ikon: 'bx-male', info: persen(L, total) },
        { label: 'Perempuan', nilai: P, satuan: 'jiwa', ikon: 'bx-female', info: persen(P, total) },
    ];
    return (
        <section className="mt-10">
            <div className="text-center">
                <h2 className="text-xl font-bold text-primary sm:text-2xl lg:text-3xl">Jumlah Penduduk</h2>
                <p className="mt-1 text-sm font-medium text-slate-500 sm:text-base">Jumlah penduduk dan kepala keluarga yang tercatat aktif</p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {kartu.map((k) => (
                    <div
                        key={k.label}
                        className={`relative overflow-hidden rounded-2xl p-4 shadow-lg sm:p-5 ${k.utama ? 'bg-primary text-white' : 'bg-white text-slate-800 ring-1 ring-black/5'}`}
                    >
                        <i className={`bx ${k.ikon} pointer-events-none absolute -bottom-3 -right-2 text-7xl ${k.utama ? 'text-white/10' : 'text-primary/10'}`} aria-hidden="true" />
                        <span className={`grid h-10 w-10 place-items-center rounded-xl text-xl ${k.utama ? 'bg-white/15' : 'bg-primary/10 text-primary'}`}>
                            <i className={`bx ${k.ikon}`} aria-hidden="true" />
                        </span>
                        <p className={`mt-3 text-xs font-semibold uppercase tracking-wider ${k.utama ? 'text-white/80' : 'text-slate-500'}`}>{k.label}</p>
                        <p className="mt-0.5 text-2xl font-bold sm:text-3xl">
                            {angka(k.nilai)} <span className={`text-sm font-medium ${k.utama ? 'text-white/80' : 'text-slate-500'}`}>{k.satuan}</span>
                        </p>
                        {k.info && <p className="mt-1 text-xs font-semibold text-primary">{k.info} dari total</p>}
                    </div>
                ))}
            </div>
        </section>
    );
};
export default JumlahPenduduk;
