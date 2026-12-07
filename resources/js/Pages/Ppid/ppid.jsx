import { Deferred, Head, Link } from "@inertiajs/react";
import { useState } from "react";
import { route } from "ziggy-js";
import MainLayout from "../../Layouts/mainLayout";
import { KATEGORI_OPTIONS } from "../../features/ppid/utils/helperPpid";
import { formatTanggal } from "../../features/indeks_desa/utils/indeksDesa";
import SkeletonPpid from "./partials/skeletonPpid";

const DASAR_HUKUM = [
    { judul: 'UU No. 14 Tahun 2008', isi: 'Keterbukaan Informasi Publik' },
    { judul: 'PP No. 61 Tahun 2010', isi: 'Pelaksanaan Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik' },
    { judul: 'Perki No. 1 Tahun 2018', isi: 'Standar Layanan Informasi Publik Desa' },
    { judul: 'Perki No. 1 Tahun 2021', isi: 'Standar Layanan Informasi Publik' },
];

const KartuSamping = ({ ikon, judul, children }) => (
    <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold text-primary">
            <i className={`bx ${ikon} text-xl`} aria-hidden="true" /> {judul}
        </h2>
        {children}
    </div>
);

const Dokumen = ({ doc }) => (
    <li className="flex flex-col gap-3 rounded-xl bg-bg p-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-red-50 text-2xl text-red-500">
                <i className="bx bxs-file-pdf" aria-hidden="true" />
            </span>
            <div className="min-w-0">
                <p className="font-semibold text-slate-700">{doc.nama_dokumen}</p>
                <p className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-slate-500">
                    <span><i className="bx bx-calendar" aria-hidden="true" /> {formatTanggal(doc.tanggal_terbit)}</span>
                    {doc.file_size && <span><i className="bx bx-hdd" aria-hidden="true" /> {doc.file_size}</span>}
                    <span><i className="bx bx-download" aria-hidden="true" /> {doc.download_count}x diunduh</span>
                </p>
            </div>
        </div>
        <div className="flex shrink-0 gap-2">
            <a
                href={route('download.pdf.ppd.id', { id: doc.id, lihat: 1 })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-primary/40 px-4 py-2 text-xs font-semibold text-primary transition hover:bg-primary/10 sm:flex-none"
            >
                <i className="bx bx-show text-base" aria-hidden="true" /> Lihat
            </a>
            <a
                href={route('download.pdf.ppd.id', doc.id)}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90 sm:flex-none"
            >
                <i className="bx bx-download text-base" aria-hidden="true" /> Unduh
            </a>
        </div>
    </li>
);

const InformasiPublik = ({ subkategori, terbaru, kontak }) => {
    const [aktif, setAktif] = useState(KATEGORI_OPTIONS[0].value);
    const [cari, setCari] = useState('');
    const kata = cari.trim().toLowerCase();

    const jumlahDokumen = (kategori) => subkategori
        .filter((s) => s.kategori_ppid === kategori)
        .reduce((n, s) => n + s.ppid_document.length, 0);

    // saat mencari, sub kategori tanpa dokumen yang cocok disembunyikan
    const daftar = subkategori
        .filter((s) => s.kategori_ppid === aktif)
        .map((s) => ({ ...s, dokumen: s.ppid_document.filter((d) => d.nama_dokumen.toLowerCase().includes(kata)) }))
        .filter((s) => !kata || s.dokumen.length > 0);

    const label = KATEGORI_OPTIONS.find((k) => k.value === aktif).label;
    const telepon = kontak?.telepon?.replace(/[^\d+]/g, '');

    return (
        <>
            <div role="tablist" aria-label="Kategori informasi publik" className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {KATEGORI_OPTIONS.map(({ value, label, desc, icon: Ikon }) => {
                    const dipilih = aktif === value;
                    return (
                        <button
                            key={value}
                            type="button"
                            role="tab"
                            id={`tab-${value}`}
                            aria-selected={dipilih}
                            aria-controls="panel-ppid"
                            onClick={() => setAktif(value)}
                            className={`group flex cursor-pointer items-center gap-4 rounded-2xl p-4 text-left transition-all duration-300 sm:flex-col sm:items-start sm:p-5 ${dipilih
                                ? 'bg-primary text-white shadow-xl'
                                : 'bg-white text-slate-700 shadow-lg ring-1 ring-black/5 hover:-translate-y-1 hover:shadow-xl'}`}
                        >
                            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${dipilih ? 'bg-white/20' : 'bg-primary/10 text-primary'}`}>
                                <Ikon className="h-6 w-6" aria-hidden="true" />
                            </span>
                            <span className="flex-1">
                                <span className="flex items-center justify-between gap-2">
                                    <span className="font-bold sm:text-lg">{label}</span>
                                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${dipilih ? 'bg-white/20' : 'bg-primary/10 text-primary'}`}>
                                        {jumlahDokumen(value)}
                                    </span>
                                </span>
                                <span className={`mt-0.5 block text-xs sm:text-sm ${dipilih ? 'text-white/80' : 'text-slate-500'}`}>{desc}</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
                <div id="panel-ppid" role="tabpanel" aria-labelledby={`tab-${aktif}`} className="space-y-4 lg:col-span-2">
                    <label className="relative block">
                        <span className="sr-only">Cari dokumen {label}</span>
                        <i className="bx bx-search pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400" aria-hidden="true" />
                        <input
                            type="search"
                            value={cari}
                            onChange={(e) => setCari(e.target.value)}
                            placeholder={`Cari dokumen ${label}...`}
                            className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-11 pr-4 text-sm text-slate-700 shadow-sm placeholder:text-slate-400 focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                    </label>

                    {daftar.length === 0 ? (
                        <div className="rounded-2xl bg-white px-6 py-14 text-center shadow-lg ring-1 ring-black/5">
                            <i className="bx bx-folder-open text-5xl text-primary/40" aria-hidden="true" />
                            <p className="mt-2 font-bold text-slate-700">
                                {kata ? 'Dokumen tidak ditemukan' : `Belum ada ${label} yang dipublikasikan`}
                            </p>
                        </div>
                    ) : daftar.map((s, i) => (
                        // key memuat tab & kata kunci agar status buka/tutup kembali ke awal saat berganti
                        <details key={`${aktif}-${kata}-${s.id}`} open={i === 0 || !!kata} className="group rounded-2xl bg-white shadow-lg ring-1 ring-black/5">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                                <span>
                                    <span className="block font-bold text-slate-800 group-open:text-primary sm:text-lg">{s.nama_sub_kategori}</span>
                                    {s.deskripsi && <span className="mt-0.5 block text-sm text-slate-500">{s.deskripsi}</span>}
                                </span>
                                <span className="flex shrink-0 items-center gap-2">
                                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">{s.dokumen.length} dokumen</span>
                                    <i className="bx bx-chevron-down text-2xl text-slate-400 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                                </span>
                            </summary>
                            <div className="border-t border-slate-100 p-4 sm:p-5">
                                {s.dokumen.length === 0
                                    ? <p className="py-4 text-center text-sm text-slate-500">Belum ada dokumen pada sub kategori ini.</p>
                                    : <ul className="space-y-3">{s.dokumen.map((d) => <Dokumen key={d.id} doc={d} />)}</ul>}
                            </div>
                        </details>
                    ))}
                </div>

                <aside className="space-y-6">
                    <KartuSamping ikon="bx-time-five" judul="Informasi Publik Terbaru">
                        {terbaru.length === 0 ? (
                            <p className="mt-3 text-sm text-slate-500">Belum ada informasi PPID yang dipublikasikan.</p>
                        ) : (
                            <ul className="mt-4 space-y-3">
                                {terbaru.map((d) => (
                                    <li key={d.id}>
                                        <a
                                            href={route('download.pdf.ppd.id', { id: d.id, lihat: 1 })}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group flex gap-3 rounded-xl p-1 transition hover:bg-bg"
                                        >
                                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-50 text-xl text-red-500">
                                                <i className="bx bxs-file-pdf" aria-hidden="true" />
                                            </span>
                                            <span className="min-w-0">
                                                <span className="line-clamp-2 text-sm font-semibold text-slate-700 group-hover:text-primary">{d.nama_dokumen}</span>
                                                <span className="text-xs text-slate-500">
                                                    {d.ppid_subkategoris?.kategori_ppid && `${d.ppid_subkategoris.kategori_ppid} · `}{formatTanggal(d.tanggal_terbit)}
                                                </span>
                                            </span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </KartuSamping>

                    <KartuSamping ikon="bx-book-bookmark" judul="Dasar Hukum">
                        <ul className="mt-4 space-y-3">
                            {DASAR_HUKUM.map((h) => (
                                <li key={h.judul} className="flex gap-3">
                                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-lg text-primary">
                                        <i className="bx bx-shield-quarter" aria-hidden="true" />
                                    </span>
                                    <span>
                                        <span className="block text-sm font-bold text-slate-700">{h.judul}</span>
                                        <span className="block text-xs text-slate-500">{h.isi}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </KartuSamping>

                    <div className="relative overflow-hidden rounded-3xl bg-primary p-5 text-white shadow-lg sm:p-6">
                        <i className="bx bx-message-square-detail pointer-events-none absolute -bottom-6 -right-4 text-[8rem] leading-none text-white/10" aria-hidden="true" />
                        <h2 className="relative text-lg font-bold">Ingin mengajukan permohonan informasi?</h2>
                        <p className="relative mt-1 text-sm text-white/80">
                            Hubungi kantor desa untuk meminta informasi publik yang belum tersedia di halaman ini.
                        </p>
                        {kontak?.email || telepon ? (
                            <div className="relative mt-4 flex flex-col gap-2">
                                {kontak?.email && (
                                    <a href={`mailto:${kontak.email}?subject=${encodeURIComponent('Permohonan Informasi Publik')}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-primary transition hover:opacity-90">
                                        <i className="bx bx-envelope text-lg" aria-hidden="true" /> Kirim Email
                                    </a>
                                )}
                                {telepon && (
                                    <a href={`tel:${telepon}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/10">
                                        <i className="bx bx-phone text-lg" aria-hidden="true" /> {kontak.telepon}
                                    </a>
                                )}
                            </div>
                        ) : (
                            <p className="relative mt-4 text-sm font-semibold">Silakan datang langsung ke kantor desa pada jam pelayanan.</p>
                        )}
                    </div>
                </aside>
            </div>
        </>
    );
};

// data dimuat susulan (Inertia::defer grup 'ppid' di Index::ppid); judul & pengantar langsung tampil
const Ppid = ({ subkategori, terbaru, kontak }) => (
    <>
        <Head title="PPID" />
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-24 text-black sm:px-6 md:pt-32 lg:px-8">
            <div className="text-center sm:text-left">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                    <i className="bx bx-folder-open" aria-hidden="true" /> PPID Desa Bonne-bonne
                </span>
                <h1 className="mt-3 text-3xl font-bold text-primary lg:text-4xl">Pejabat Pengelola Informasi dan Dokumentasi</h1>
                <p className="mt-2 max-w-3xl text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
                    Pejabat Pengelola Informasi dan Dokumentasi (PPID) adalah pejabat yang bertanggung jawab di bidang penyimpanan,
                    pendokumentasian, penyediaan, dan/atau pelayanan informasi di badan publik.
                </p>
            </div>

            <Deferred data={['subkategori', 'terbaru', 'kontak']} fallback={<SkeletonPpid />}>
                <InformasiPublik subkategori={subkategori} terbaru={terbaru} kontak={kontak} />
            </Deferred>
        </div>
    </>
);
Ppid.layout = (page) => <MainLayout children={page} />;
export default Ppid;
