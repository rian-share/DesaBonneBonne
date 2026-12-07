import { Bar } from 'react-chartjs-2';
import { rupiah } from '../../../../features/infografis/kartu';
import { DaftarAkordeon, KARTU, Kosong, WARNA_SERI, opsiBatang, pecahLabel } from './umum';

// grafik hanya di desktop (seperti aslinya), rincian akordeon tampil di semua ukuran layar
const PendapatanDesaTahunIni = ({ tahun, kelompok, total }) => {
    if (kelompok.length === 0) return <Kosong judul={`Pendapatan Desa ${tahun}`} pesan={`Belum ada data pendapatan untuk tahun ${tahun}`} />;
    const data = {
        labels: kelompok.map((k) => pecahLabel(k.nama)),
        datasets: [{ label: 'Pendapatan', data: kelompok.map((k) => k.total), backgroundColor: kelompok.map((_, i) => WARNA_SERI[i % WARNA_SERI.length]), borderRadius: 6, borderSkipped: false, barPercentage: 0.5, categoryPercentage: 0.8 }],
    };
    return (
        <>
            <div className={`${KARTU} mt-10 hidden flex-col items-center md:flex`}>
                <h2 className="mb-6 w-full text-left text-xl font-extrabold leading-snug text-primary md:text-2xl">Pendapatan Desa {tahun}</h2>
                <div className="relative aspect-[16/9] w-full md:aspect-[2/1]">
                    <Bar data={data} options={opsiBatang} role="img" aria-label={`Pendapatan desa ${tahun}: ${kelompok.map((k) => `${k.nama} ${rupiah(k.total)}`).join(', ')}`} />
                </div>
            </div>
            <DaftarAkordeon kelompok={kelompok} totalJenis={total} className="mt-10" />
        </>
    );
};
export default PendapatanDesaTahunIni;
