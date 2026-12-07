import { Bar } from 'react-chartjs-2';
import { rupiah } from '../../../../features/infografis/kartu';
import { DaftarAkordeon, DonatInteraktif, WARNA_MASUK, KARTU, Kosong, WARNA_KELUAR, opsiBatang } from './umum';

// pembiayaan: HP donat penerimaan vs pengeluaran, desktop grafik batang, lalu rincian per kelompok
const KeuanganDesa = ({ tahun, ringkasan, kelompok }) => {
    if (kelompok.length === 0) return <Kosong judul={`Pembiayaan Desa ${tahun}`} pesan={`Belum ada data pembiayaan untuk tahun ${tahun}`} />;
    const { penerimaan, pengeluaran } = ringkasan;
    const data = {
        labels: ['Penerimaan', 'Pengeluaran'],
        datasets: [{ label: 'Pembiayaan', data: [penerimaan, pengeluaran], backgroundColor: [WARNA_MASUK, WARNA_KELUAR], borderRadius: 6, borderSkipped: false, barPercentage: 0.45, categoryPercentage: 0.8 }],
    };
    const opsi = { ...opsiBatang, plugins: { ...opsiBatang.plugins, tooltip: { callbacks: { label: (c) => `${c.label}: ${rupiah(c.raw)}` } } } };
    return (
        <>
            <DonatInteraktif
                judul={`Keuangan Desa ${tahun}`}
                data={[{ label: 'Penerimaan', nilai: penerimaan }, { label: 'Pengeluaran', nilai: pengeluaran }]}
                warna={[WARNA_MASUK, WARNA_KELUAR]}
            />
            <div className={`${KARTU} mt-10 hidden flex-col items-center md:flex`}>
                <h2 className="mb-6 w-full text-left text-xl font-extrabold leading-snug text-primary md:text-2xl">Pembiayaan Desa {tahun}</h2>
                <div className="relative aspect-[16/9] w-full md:aspect-[2/1]">
                    <Bar data={data} options={opsi} role="img" aria-label={`Pembiayaan desa ${tahun}: penerimaan ${rupiah(penerimaan)}, pengeluaran ${rupiah(pengeluaran)}`} />
                </div>
            </div>
            <DaftarAkordeon kelompok={kelompok} totalJenis={penerimaan + pengeluaran} />
        </>
    );
};
export default KeuanganDesa;
