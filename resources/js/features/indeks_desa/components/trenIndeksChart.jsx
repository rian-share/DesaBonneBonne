import { Line } from 'react-chartjs-2';
import { LineChart } from 'lucide-react';
import { useTrenChart } from '../hooks/useChartIndeks';
import KartuGrafik from './kartuGrafik';

const TrenIndeksChart = ({ indeksDesa, daftarStatus }) => {
    const { data, options } = useTrenChart(indeksDesa, daftarStatus);
    return (
        <KartuGrafik
            Icon={LineChart}
            title="Tren Nilai Indeks Desa"
            subtitle="Perkembangan nilai indeks dari tahun ke tahun (skala 0–100)"
            className="h-full"
        >
            <div className="h-72">
                <Line data={data} options={options} role="img" aria-label="Grafik garis tren nilai Indeks Desa per tahun" />
            </div>
            {indeksDesa.length === 1 && (
                <p className="text-xs text-stone-400">Tren akan terlihat setelah ada data lebih dari satu tahun.</p>
            )}
        </KartuGrafik>
    );
};

export default TrenIndeksChart;
