import { Bagian, angka, persen } from '../../../../features/infografis/kartu';

// ikon kartu ditebak dari kata kunci; pekerjaan diisi bebas di admin, sisanya memakai ikon umum
const IKON = [
    [/tani|kebun|ternak/i, 'bx-leaf'],
    [/nelayan|ikan/i, 'bx-water'],
    [/pelajar|mahasiswa|siswa/i, 'bx-book-open'],
    [/guru|dosen/i, 'bx-chalkboard'],
    [/dagang|wiraswasta|usaha/i, 'bx-store'],
    [/rumah tangga/i, 'bx-home-heart'],
    [/pns|asn|tni|polri|pegawai/i, 'bx-id-card'],
    [/belum|tidak bekerja/i, 'bx-user-x'],
    [/tidak diisi/i, 'bx-help-circle'],
];
const ikon = (nama) => IKON.find(([pola]) => pola.test(nama))?.[1] ?? 'bx-briefcase-alt-2';

const BerdasarkanPekerjaan = ({ pekerjaan, total }) => (
    <Bagian judul="Berdasarkan Pekerjaan" sub="Jenis pekerjaan penduduk sesuai data kependudukan">
        {pekerjaan.length === 0 ? (
            <p className="py-10 text-center text-sm font-semibold text-slate-500">Belum ada data pekerjaan</p>
        ) : (
            <div className="grid gap-6 lg:grid-cols-5">
                <div className="grid grid-cols-2 content-start gap-3 lg:col-span-3 xl:grid-cols-3">
                    {pekerjaan.slice(0, 6).map((p, i) => (
                        <div key={p.label} className={`rounded-2xl p-4 ${i === 0 ? 'bg-primary text-white' : 'bg-bg text-slate-800'}`}>
                            <span className={`grid h-10 w-10 place-items-center rounded-xl text-xl ${i === 0 ? 'bg-white/15' : 'bg-white text-primary shadow-sm'}`}>
                                <i className={`bx ${ikon(p.label)}`} aria-hidden="true" />
                            </span>
                            <p className={`mt-3 line-clamp-2 text-sm font-semibold ${i === 0 ? 'text-white/90' : 'text-slate-600'}`}>{p.label}</p>
                            <p className="mt-0.5 text-2xl font-bold">
                                {angka(p.jumlah)} <span className={`text-xs font-medium ${i === 0 ? 'text-white/80' : 'text-slate-500'}`}>jiwa</span>
                            </p>
                        </div>
                    ))}
                </div>

                <div className="overflow-hidden rounded-2xl ring-1 ring-slate-100 lg:col-span-2">
                    <div className="hide-scrollbar max-h-96 overflow-auto">
                        <table className="w-full text-left text-sm">
                            <caption className="sr-only">Jumlah penduduk per jenis pekerjaan</caption>
                            <thead className="sticky top-0 bg-primary text-xs uppercase tracking-wide text-white">
                                <tr>
                                    <th scope="col" className="w-12 px-4 py-3 text-center">No</th>
                                    <th scope="col" className="px-4 py-3">Jenis Pekerjaan</th>
                                    <th scope="col" className="px-4 py-3 text-right">Jumlah</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {pekerjaan.map((p, i) => (
                                    <tr key={p.label} className="even:bg-bg/60">
                                        <td className="px-4 py-2.5 text-center text-slate-500">{i + 1}</td>
                                        <td className="px-4 py-2.5 font-medium text-slate-700">{p.label}</td>
                                        <td className="px-4 py-2.5 text-right">
                                            <b className="text-slate-800">{angka(p.jumlah)}</b>
                                            <span className="ml-1 text-xs text-slate-500">({persen(p.jumlah, total)})</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        )}
    </Bagian>
);
export default BerdasarkanPekerjaan;
