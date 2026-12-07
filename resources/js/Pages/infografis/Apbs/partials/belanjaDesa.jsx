import { Bar } from 'react-chartjs-2';
import { rupiah } from '../../../../features/infografis/kartu';
import { DaftarAkordeon, DonatInteraktif, KARTU, Kosong, WARNA_SERI, opsiBatang, pecahLabel } from './umum';

// desktop: grafik batang, HP: donat interaktif, lalu rincian per bidang
const BelanjaDesa = ({ tahun, kelompok, total }) => {
    if (kelompok.length === 0) return <Kosong judul={`Belanja Desa ${tahun}`} pesan={`Belum ada data belanja untuk tahun ${tahun}`} />;
    const data = {
        labels: kelompok.map((k) => pecahLabel(k.nama)),
        datasets: [{ label: 'Belanja Desa', data: kelompok.map((k) => k.total), backgroundColor: kelompok.map((_, i) => WARNA_SERI[i % WARNA_SERI.length]), borderRadius: 6, barPercentage: 0.8, categoryPercentage: 1.0, borderWidth: 0 }],
    };
    return (
        <>
            <div className={`${KARTU} mt-10 hidden flex-col items-center md:flex`}>
                <h2 className="mb-6 w-full text-left text-xl font-extrabold leading-snug text-primary md:text-2xl">Belanja Desa {tahun}</h2>
                <div className="relative aspect-[16/9] w-full md:aspect-[2/1]">
                    <Bar data={data} options={opsiBatang} role="img" aria-label={`Belanja desa ${tahun}: ${kelompok.map((k) => `${k.nama} ${rupiah(k.total)}`).join(', ')}`} />
                </div>
            </div>
            <DonatInteraktif judul={`Belanja Desa ${tahun}`} data={kelompok.map((k) => ({ label: k.nama, nilai: k.total }))} warna={WARNA_SERI} />
            <DaftarAkordeon kelompok={kelompok} totalJenis={total} />
        </>
    );
};
export default BelanjaDesa;
