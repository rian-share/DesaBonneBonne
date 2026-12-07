import { Bagian, WARNA, angka, persen } from '../../../../features/infografis/kartu';

// kriteria dihitung di Infografis::statistikPenduduk (UU Pemilu: >= 17 tahun atau sudah/pernah kawin)
const WajibPilih = ({ wajibPilih, total }) => {
    const { wajib, bukan } = wajibPilih;
    const jumlahWajib = wajib.L + wajib.P;
    return (
        <Bagian judul="Berdasarkan Wajib Pilih" sub="Penduduk berumur 17 tahun ke atas atau sudah/pernah menikah">
            <div className="rounded-2xl bg-primary p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Wajib Pilih</p>
                <p className="mt-0.5 text-3xl font-bold">
                    {angka(jumlahWajib)} <span className="text-sm font-medium text-white/80">jiwa · {persen(jumlahWajib, total)} penduduk</span>
                </p>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/20" role="img" aria-label={`${persen(jumlahWajib, total)} penduduk adalah wajib pilih`}>
                    <div className="h-full rounded-full bg-white" style={{ width: `${total ? (jumlahWajib / total) * 100 : 0}%` }} />
                </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
                {[['Laki-Laki', wajib.L, 'bx-male', WARNA.L], ['Perempuan', wajib.P, 'bx-female', WARNA.P]].map(([label, nilai, ikon, warna]) => (
                    <div key={label} className="rounded-2xl bg-bg p-4">
                        <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                            <i className={`bx ${ikon} text-lg`} style={{ color: warna }} aria-hidden="true" /> {label}
                        </span>
                        <p className="mt-1 text-xl font-bold text-slate-800">{angka(nilai)} <span className="text-xs font-medium text-slate-500">jiwa</span></p>
                    </div>
                ))}
            </div>
            <p className="mt-4 flex items-center gap-2 rounded-2xl border border-dashed border-slate-200 px-4 py-3 text-sm text-slate-600">
                <i className="bx bx-info-circle text-lg text-primary" aria-hidden="true" />
                <span>Belum wajib pilih: <b className="text-slate-800">{angka(bukan.L + bukan.P)} jiwa</b> ({angka(bukan.L)} laki-laki, {angka(bukan.P)} perempuan)</span>
            </p>
        </Bagian>
    );
};
export default WajibPilih;
