import { Radar } from 'react-chartjs-2';
import { Radar as RadarIcon } from 'lucide-react';
import { useRadarChart } from '../hooks/useChartIndeks';
import KartuGrafik from './kartuGrafik';

const DimensiRadarChart = ({ rekapAktif, rekapLalu, tahunAktif, tahunLalu }) => {
    const { data, options } = useRadarChart(rekapAktif, rekapLalu, tahunAktif, tahunLalu);
    return (
        <KartuGrafik
            Icon={RadarIcon}
            title="Capaian per Dimensi"
            subtitle={rekapLalu ? `Persentase skor terhadap skor maksimal, ${tahunAktif} vs ${tahunLalu}` : 'Persentase skor terhadap skor maksimal'}
            className="h-full"
        >
            <div className="h-80">
                <Radar data={data} options={options} role="img" aria-label="Grafik radar capaian tiap dimensi Indeks Desa" />
            </div>
        </KartuGrafik>
    );
};

export default DimensiRadarChart;
