import { useForm } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { route } from 'ziggy-js';
import { ikonProgram } from './umum';

const animasi = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 }, transition: { duration: 0.25 } };

const Hasil = ({ hasil }) => {
    if (!hasil) {
        return (
            <motion.div key="kosong" {...animasi} className="rounded-2xl bg-white/10 p-6 text-center ring-1 ring-white/20 backdrop-blur-sm">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/15 text-3xl"><i className="bx bx-search-alt" aria-hidden="true" /></span>
                <p className="mt-3 font-bold">Hasil pengecekan tampil di sini</p>
                <p className="mx-auto mt-1 max-w-xs text-sm text-white/75">Masukkan 16 digit NIK yang tertera pada KTP atau Kartu Keluarga.</p>
            </motion.div>
        );
    }
    if (!hasil.status) {
        return (
            <motion.div key="tidak" {...animasi} className="rounded-2xl bg-white p-5 text-slate-800 shadow-xl">
                <div className="flex items-start gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-2xl text-amber-600"><i className="bx bx-info-circle" aria-hidden="true" /></span>
                    <div>
                        <p className="font-bold">Belum tercatat sebagai penerima</p>
                        <p className="mt-0.5 text-sm text-slate-600">{hasil.message}</p>
                        <p className="mt-2 text-xs text-slate-500">Merasa memenuhi syarat? Silakan hubungi kantor desa untuk diusulkan.</p>
                    </div>
                </div>
            </motion.div>
        );
    }
    const { nama, dusun, program } = hasil.data_bansos;
    return (
        <motion.div key="ada" {...animasi} className="rounded-2xl bg-white p-5 text-slate-800 shadow-xl">
            <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-2xl text-emerald-600"><i className="bx bxs-badge-check" aria-hidden="true" /></span>
                <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Terdaftar sebagai penerima</p>
                    <p className="truncate text-lg font-black">{nama}</p>
                    {dusun && <p className="text-xs text-slate-500">Dusun {dusun}</p>}
                </div>
            </div>
            <ul className="mt-4 space-y-2">
                {program.map((p) => (
                    <li key={`${p.nama_program}-${p.tahun}`} className="flex items-center gap-3 rounded-xl bg-bg px-3 py-2.5">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary text-lg text-white"><i className={`bx ${ikonProgram(p.nama_program)}`} aria-hidden="true" /></span>
                        <span className="min-w-0">
                            <span className="block text-sm font-bold leading-snug">{p.nama_program}</span>
                            <span className="text-xs text-slate-500">{p.sumber_dana} · Tahun {p.tahun}</span>
                        </span>
                    </li>
                ))}
            </ul>
        </motion.div>
    );
};

const CekPenerimaBansos = () => {
    const { data, setData, post, processing, errors } = useForm({ nik: '' });
    const [hasil, setHasil] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        // muat ulang sebagian (flash & errors saja) agar data grafik di bawah tidak dimuat ulang
        post(route('infografis.bansos.cek'), {
            only: ['flash', 'errors'],
            preserveScroll: true,
            preserveState: true,
            onSuccess: (page) => setHasil(page.props.flash ?? null),
            onError: () => setHasil(null),
        });
    };

    return (
        <section className="relative mt-6 overflow-hidden rounded-3xl bg-primary p-6 text-white shadow-lg shadow-primary/30 sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-white/5" aria-hidden="true" />

            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_400px]">
                <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                        <i className="bx bx-shield-quarter" aria-hidden="true" /> Transparansi Bantuan Sosial
                    </span>
                    <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">Cek Penerima Bansos</h1>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                        Ketahui apakah Anda tercatat sebagai penerima bantuan sosial di Desa Bonne-Bonne beserta program yang diterima.
                    </p>
                    <form onSubmit={submit} className="mt-6 max-w-xl" noValidate>
                        <label htmlFor="nik-bansos" className="sr-only">Nomor Induk Kependudukan (NIK)</label>
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <i className="bx bx-id-card absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400" aria-hidden="true" />
                                <input
                                    id="nik-bansos"
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="off"
                                    placeholder="Masukkan 16 digit NIK"
                                    value={data.nik}
                                    onChange={(e) => setData('nik', e.target.value.replace(/\D/g, '').slice(0, 16))}
                                    aria-invalid={!!errors.nik}
                                    aria-describedby="nik-bansos-info"
                                    className="w-full rounded-xl bg-white py-3.5 pl-11 pr-14 text-sm tracking-wider text-slate-900 outline-none ring-2 ring-transparent transition focus:ring-white/60 sm:text-base"
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 tabular-nums">{data.nik.length}/16</span>
                            </div>
                            <button type="submit" disabled={processing}
                                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-white px-4 font-bold text-primary transition hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-wait disabled:opacity-70 sm:px-6">
                                <i className={`bx ${processing ? 'bx-loader-alt animate-spin' : 'bx-search'} text-xl`} aria-hidden="true" />
                                <span className="hidden sm:inline">{processing ? 'Mencari...' : 'Cek'}</span>
                            </button>
                        </div>
                        {errors.nik && <p role="alert" className="mt-2 text-sm font-semibold text-amber-200">{errors.nik}</p>}
                        <p id="nik-bansos-info" className="mt-3 flex items-center gap-1.5 text-xs text-white/70">
                            <i className="bx bx-lock-alt" aria-hidden="true" /> NIK hanya dipakai untuk pengecekan dan nama ditampilkan tersamar.
                        </p>
                    </form>
                </div>
                <div aria-live="polite">
                    <AnimatePresence mode="wait"><Hasil hasil={hasil} /></AnimatePresence>
                </div>
            </div>
        </section>
    );
};
export default CekPenerimaBansos;
