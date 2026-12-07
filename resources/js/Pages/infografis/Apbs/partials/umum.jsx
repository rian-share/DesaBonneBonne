import { AnimatePresence, motion } from 'framer-motion';
import { useId, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { WARNA, rupiah } from '../../../../features/infografis/kartu';

// gaya bersama halaman APB (tata letak asli halaman ini)
export const LEBAR = 'w-full lg:w-[95%] mx-auto xl:w-[90%] 2xl:w-[80%]';
export const KARTU = `bg-white ${LEBAR} rounded-2xl p-6 shadow-md border border-gray-100`;
// warna grafik mengikuti palet infografis (sama dengan infografis penduduk)
export const WARNA_MASUK = WARNA.L; // pendapatan & penerimaan
export const WARNA_KELUAR = WARNA.P; // belanja & pengeluaran
export const WARNA_SERI = WARNA.seri; // per kelompok / bidang

// pengganti grafik + rincian bila jenis anggaran ini belum punya rincian yang dipublikasikan
export const Kosong = ({ judul, pesan }) => (
    <div className={`${KARTU} mt-10 flex flex-col items-center text-center`}>
        <h2 className="mb-4 w-full text-xl font-extrabold leading-snug text-primary md:text-left md:text-2xl">{judul}</h2>
        <i className="bx bx-folder-open text-5xl text-primary/40" aria-hidden="true" />
        <p className="mt-2 text-sm font-semibold text-gray-600 md:text-base">{pesan}</p>
    </div>
);

// label sumbu panjang dipecah per dua kata agar tidak bertumpuk
export const pecahLabel = (s) => s.match(/\S+(?:\s+\S+)?/g) ?? [s];

export const opsiBatang = {
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: { top: 25 } },
    plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${rupiah(c.raw)}` } },
    },
    scales: {
        x: { grid: { display: true, color: 'rgba(229, 231, 235, 0.8)' }, ticks: { color: '#6b7280', font: { weight: '600', size: 11 } } },
        y: { beginAtZero: true, grid: { color: 'rgba(229, 231, 235, 0.6)' }, ticks: { color: '#9ca3af', font: { size: 10 }, callback: (v) => v.toLocaleString('id-ID') } },
    },
};

// Donat versi HP: sentuh/arahkan ke potongan untuk melihat nama & nilainya; sentuh lagi untuk melepas.
// data = [{ label, nilai }]
export const DonatInteraktif = ({ judul, data, warna }) => {
    const [dipilih, setDipilih] = useState(null);
    const [disorot, setDisorot] = useState(null);
    const aktif = data[disorot ?? dipilih];

    const chartData = {
        labels: data.map((d) => d.label),
        datasets: [{
            data: data.map((d) => d.nilai),
            backgroundColor: data.map((_, i) => warna[i % warna.length]),
            borderWidth: 0,
            borderRadius: 20,
            spacing: 6,
            cutout: '72%',
            hoverOffset: 12,
            offset: data.map((_, i) => (i === dipilih ? 12 : 0)), // potongan terpilih tetap mengembang
        }],
    };
    const options = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        onHover: (_, el) => setDisorot(el.length ? el[0].index : null),
        onClick: (_, el) => setDipilih((lama) => (el.length && el[0].index !== lama ? el[0].index : null)),
    };

    return (
        <div className={`${KARTU} mt-10 flex flex-col items-center md:hidden`}>
            <h2 className="mb-4 text-center text-xl font-extrabold text-primary">{judul}</h2>
            <div className="relative mb-2 flex aspect-square w-full cursor-pointer items-center justify-center p-2">
                <Doughnut data={chartData} options={options} role="img" aria-label={`${judul}: ${data.map((d) => `${d.label} ${rupiah(d.nilai)}`).join(', ')}`} />
            </div>
            <div aria-live="polite" className={`pointer-events-none flex min-h-[56px] flex-col justify-center px-2 text-center transition-opacity duration-200 ${aktif ? '' : 'opacity-0'}`}>
                <p className="text-sm font-extrabold leading-tight text-gray-800">{aktif?.label}</p>
                <p className="mt-0.5 text-sm font-extrabold text-gray-800">{aktif && rupiah(aktif.nilai)}</p>
            </div>
        </div>
    );
};

const BatangPersen = ({ persen, className }) => (
    <div className={`relative items-center justify-center overflow-hidden rounded-full bg-primary/15 ${className}`}>
        <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-primary/80"
            initial={{ width: 0 }}
            whileInView={{ width: `${persen}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        {/* teks di tengah: putih bila batang sudah menutupi bagian tengah */}
        <span className={`relative text-[10px] font-extrabold tracking-wider ${persen >= 50 ? 'text-white' : 'text-primary'}`}>
            {persen.toFixed(2)}%
        </span>
    </div>
);

const Akordeon = ({ nama, total, totalJenis, items }) => {
    const [buka, setBuka] = useState(false);
    const id = useId();
    const persen = totalJenis ? (total / totalJenis) * 100 : 0;
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <button
                type="button"
                onClick={() => setBuka(!buka)}
                aria-expanded={buka}
                aria-controls={id}
                className="flex w-full cursor-pointer items-start justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:items-center md:gap-10"
            >
                <div className="flex w-full flex-col gap-1.5 pr-2 md:w-fit">
                    <span className="text-sm font-bold text-gray-800 md:text-base md:text-nowrap">{nama}</span>
                    <BatangPersen persen={persen} className="flex h-4 w-40 md:hidden" />
                </div>
                <BatangPersen persen={persen} className="hidden h-8 w-full self-center md:flex" />
                <div className="flex shrink-0 items-center gap-1 pt-0.5">
                    <span className="text-sm font-bold text-gray-800 md:text-base">{rupiah(total)}</span>
                    <motion.svg
                        animate={{ rotate: buka ? 0 : 180 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="h-4 w-4 text-gray-700"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </motion.svg>
                </div>
            </button>
            <AnimatePresence initial={false}>
                {buka && (
                    <motion.div
                        id={id}
                        key="rincian"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                    >
                        <div className="mt-4 border-t border-gray-200 pt-3">
                            <div className="flex justify-between border-b border-gray-200 pb-2.5 text-xs font-extrabold text-gray-900">
                                <span className="lg:grow lg:text-center">Uraian</span>
                                <span className="lg:grow lg:text-center">Anggaran</span>
                            </div>
                            <div className="divide-y divide-gray-100 text-[11px] font-semibold text-gray-700">
                                {items.map((item) => (
                                    <div key={item.uraian} className="flex items-center justify-between gap-3 py-2.5">
                                        <span className="uppercase leading-tight">{item.uraian}</span>
                                        <span className="shrink-0 font-bold text-gray-900">{rupiah(item.anggaran)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// kelompok = [{ nama, total, items }] dari Apbs_Kelompok::rekapPublik; persen dihitung terhadap totalJenis
export const DaftarAkordeon = ({ kelompok, totalJenis, className = 'mt-5' }) => (
    <div className={`${LEBAR} flex flex-col gap-3 ${className}`}>
        {kelompok.map((k) => <Akordeon key={k.nama} {...k} totalJenis={totalJenis} />)}
    </div>
);
