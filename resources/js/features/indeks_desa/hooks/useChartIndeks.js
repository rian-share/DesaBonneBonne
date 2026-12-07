import 'chart.js/auto'; // registrasi semua komponen chart.js untuk react-chartjs-2
import { useMemo } from 'react';
import { formatAngka, labelBaris } from '../utils/indeksDesa';

const TEKS = '#57534e';   // stone-600
const TEKS_2 = '#a8a29e'; // stone-400
const GRID = '#e7e5e4';   // stone-200
const BIRU = '#257de0';
const ORANYE = '#f47230';

const tooltipDasar = {
    backgroundColor: '#1c1917',
    padding: 10,
    cornerRadius: 10,
    titleFont: { weight: 'bold' },
    boxPadding: 4,
};

// Tren nilai indeks per tahun (satu seri → tanpa legend, judul kartu yang menamainya)
export const useTrenChart = (indeksDesa, daftarStatus) => useMemo(() => ({
    data: {
        labels: indeksDesa.map(v => v.tahun),
        datasets: [{
            label: 'Nilai Indeks Desa',
            data: indeksDesa.map(v => v.nilai_indeks),
            borderColor: BIRU,
            backgroundColor: 'rgba(37, 125, 224, 0.08)',
            fill: true,
            tension: 0.3,
            borderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointHitRadius: 16,
            pointBackgroundColor: BIRU,
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
        }],
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
            legend: { display: false },
            tooltip: {
                ...tooltipDasar,
                callbacks: {
                    title: c => `Tahun ${c[0].label}`,
                    label: c => `Nilai: ${formatAngka(c.parsed.y)}`,
                    afterLabel: c => {
                        const s = daftarStatus.find(v => v.id === indeksDesa[c.dataIndex].status_id);
                        return s ? `Status: ${s.nama}` : '';
                    },
                },
            },
        },
        scales: {
            y: { min: 0, max: 100, ticks: { color: TEKS_2, stepSize: 20 }, grid: { color: GRID }, border: { display: false } },
            x: { ticks: { color: TEKS }, grid: { display: false } },
        },
    },
}), [indeksDesa, daftarStatus]);

// Capaian (%) per dimensi: tahun terpilih vs data tahun sebelumnya
export const useRadarChart = (rekapAktif, rekapLalu, tahunAktif, tahunLalu) => useMemo(() => {
    const datasets = [{
        label: `${tahunAktif}`,
        data: rekapAktif.map(d => d.persen),
        borderColor: BIRU,
        backgroundColor: 'rgba(37, 125, 224, 0.15)',
        borderWidth: 2,
        pointRadius: 4,
        pointHitRadius: 14,
        pointBackgroundColor: BIRU,
        pointBorderColor: '#ffffff',
    }];
    if (rekapLalu) datasets.push({
        label: `${tahunLalu}`,
        data: rekapLalu.map(d => d.persen),
        borderColor: ORANYE,
        backgroundColor: 'rgba(244, 114, 48, 0.06)',
        borderWidth: 2,
        borderDash: [5, 4],
        pointRadius: 4,
        pointHitRadius: 14,
        pointBackgroundColor: ORANYE,
        pointBorderColor: '#ffffff',
    });

    return {
        data: { labels: rekapAktif.map(d => labelBaris(d.nama)), datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: datasets.length > 1,
                    position: 'bottom',
                    labels: { usePointStyle: true, color: TEKS, padding: 16 },
                },
                tooltip: {
                    ...tooltipDasar,
                    callbacks: {
                        title: c => rekapAktif[c[0].dataIndex].nama,
                        label: c => {
                            const rekap = c.datasetIndex === 0 ? rekapAktif : rekapLalu;
                            const d = rekap[c.dataIndex];
                            return `${c.dataset.label}: ${formatAngka(c.parsed.r, 1)}% (${d.skor}/${d.skor_maks})`;
                        },
                    },
                },
            },
            scales: {
                r: {
                    min: 0,
                    max: 100,
                    ticks: { stepSize: 25, color: TEKS_2, backdropColor: 'transparent', callback: v => `${v}%` },
                    grid: { color: GRID },
                    angleLines: { color: GRID },
                    pointLabels: { color: TEKS, font: { size: 11, weight: '600' } },
                },
            },
        },
    };
}, [rekapAktif, rekapLalu, tahunAktif, tahunLalu]);

// Capaian (%) tiap sub-dimensi, bar diwarnai per dimensi (satu dataset per dimensi → legend = dimensi)
export const useSubDimensiChart = (rekap) => useMemo(() => {
    const subs = rekap.flatMap(d => d.sub.map(s => ({ ...s, dimensi_id: d.id })));
    return {
        data: {
            labels: subs.map(s => s.nama),
            datasets: rekap.map(d => ({
                label: d.nama,
                data: subs.map(s => (s.dimensi_id === d.id ? s.persen : null)),
                backgroundColor: d.warna,
                borderRadius: 4,
                borderSkipped: 'start',
                grouped: false, // tiap baris hanya punya satu bar, jadi jangan digeser seperti grouped bar
                maxBarThickness: 16,
            })),
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { usePointStyle: true, pointStyle: 'rectRounded', color: TEKS, padding: 14 },
                },
                tooltip: {
                    ...tooltipDasar,
                    callbacks: {
                        title: c => `${c[0].label} · ${c[0].dataset.label}`,
                        label: c => {
                            const s = subs[c.dataIndex];
                            return `Capaian ${formatAngka(c.raw, 1)}% (skor ${s.skor} dari ${s.skor_maks})`;
                        },
                    },
                },
            },
            scales: {
                x: { min: 0, max: 100, ticks: { color: TEKS_2, callback: v => `${v}%` }, grid: { color: GRID }, border: { display: false } },
                y: { ticks: { color: TEKS, font: { size: 11 } }, grid: { display: false } },
            },
        },
    };
}, [rekap]);
