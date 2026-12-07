import { Bar } from 'react-chartjs-2';
import { BarChart3 } from 'lucide-react';
import { useSubDimensiChart } from '../hooks/useChartIndeks';
import KartuGrafik from './kartuGrafik';

const SubDimensiBarChart = ({ rekap, tahun }) => {
    const { data, options } = useSubDimensiChart(rekap);
    const jumlahSub = rekap.reduce((a, d) => a + d.sub.length, 0);
    return (
        <KartuGrafik
            Icon={BarChart3}
            title="Capaian per Sub-dimensi"
            subtitle={`Sub-dimensi dengan bar terpendek adalah prioritas perbaikan tahun ${tahun}`}
        >
            {/* tinggi mengikuti jumlah baris agar bar tidak berdesakan */}
            <div style={{ height: Math.max(320, jumlahSub * 30 + 80) }}>
                <Bar data={data} options={options} role="img" aria-label="Grafik batang capaian tiap sub-dimensi Indeks Desa" />
            </div>
        </KartuGrafik>
    );
};

export default SubDimensiBarChart;
