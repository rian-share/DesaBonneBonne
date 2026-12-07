import { Deferred, Head, Link } from "@inertiajs/react";
import { useState } from "react";
import { route } from "ziggy-js";
import MainLayout from "../../Layouts/mainLayout";
import { PETA_DESA_SRC } from "../Home/partials/peta";
import { SkeletonBagan, SkeletonPetaLokasi, SkeletonVisiMisi } from "./partials/skeletonProfil";

const BAGAN = [
    { id: 'pemerintahan', label: 'Pemerintahan Desa', judul: 'Struktur Organisasi Pemerintahan Desa' },
    { id: 'bpd', label: 'BPD', judul: 'Struktur Organisasi Badan Permusyawaratan Desa' },
];

// posisi di grid 3x3 agar batas wilayah tersusun seperti mata angin
const BATAS = [
    { id: 'utara', label: 'Utara', ikon: 'bx-up-arrow-alt', posisi: 'col-start-2 row-start-1' },
    { id: 'barat', label: 'Barat', ikon: 'bx-left-arrow-alt', posisi: 'col-start-1 row-start-2' },
    { id: 'timur', label: 'Timur', ikon: 'bx-right-arrow-alt', posisi: 'col-start-3 row-start-2' },
    { id: 'selatan', label: 'Selatan', ikon: 'bx-down-arrow-alt', posisi: 'col-start-2 row-start-3' },
];

const angka = (n) => Number(n).toLocaleString('id-ID');

const JudulBagian = ({ judul, sub }) => (
    <div className="text-center sm:text-left">
        <h2 className="text-2xl font-bold text-primary sm:text-3xl">{judul}</h2>
        <p className="mt-1 text-sm font-medium text-slate-600 sm:text-base">{sub}</p>
    </div>
);

const Kosong = ({ ikon, teks }) => (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-14 text-center">
        <i className={`bx ${ikon} text-5xl text-primary/40`} aria-hidden="true" />
        <p className="font-bold text-slate-600">{teks}</p>
    </div>
);

const VisiMisi = ({ data }) => {
    if (!data?.visi) {
        return <div className="mt-6 rounded-3xl bg-white shadow-lg ring-1 ring-black/5"><Kosong ikon="bx-target-lock" teks="Visi dan misi desa belum tersedia" /></div>;
    }
    return (
        <div className="mt-6 grid gap-5 lg:grid-cols-5">
            <div className="relative overflow-hidden rounded-3xl bg-primary p-6 text-white shadow-lg sm:p-8 lg:col-span-2">
                <i className="bx bxs-quote-left pointer-events-none absolute -right-4 -top-6 text-[10rem] leading-none text-white/10" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    <i className="bx bx-bullseye" aria-hidden="true" /> Visi
                </span>
                <p className="relative mt-5 text-lg font-semibold leading-relaxed sm:text-xl">“{data.visi}”</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5 sm:p-8 lg:col-span-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                    <i className="bx bx-list-check" aria-hidden="true" /> Misi
                </span>
                <ol className="mt-5 space-y-4">
                    {(data.misi ?? []).map(({ misi }, i) => (
                        <li key={i} className="flex gap-3">
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">{i + 1}</span>
                            <p className="pt-1 text-sm leading-relaxed text-slate-700 sm:text-base">{misi}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
};

const BaganDesa = ({ bagan }) => {
    const [aktif, setAktif] = useState(BAGAN[0].id);
    const tab = BAGAN.find((b) => b.id === aktif);
    const gambar = bagan[aktif];
    return (
        <>
            <div role="tablist" aria-label="Pilih bagan" className="mt-6 inline-flex w-full rounded-full bg-white p-1 shadow-md ring-1 ring-black/5 sm:w-auto">
                {BAGAN.map((b) => (
                    <button
                        key={b.id}
                        type="button"
                        role="tab"
                        id={`tab-${b.id}`}
                        aria-selected={aktif === b.id}
                        aria-controls="panel-bagan"
                        onClick={() => setAktif(b.id)}
                        className={`flex-1 cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 sm:flex-none ${aktif === b.id ? 'bg-primary text-white shadow' : 'text-slate-600 hover:text-primary'}`}
                    >
                        {b.label}
                    </button>
                ))}
            </div>
            <div id="panel-bagan" role="tabpanel" aria-labelledby={`tab-${aktif}`} className="mt-4 overflow-hidden rounded-3xl bg-white p-3 shadow-lg ring-1 ring-black/5 sm:p-5">
                <h3 className="px-1 pb-3 text-center text-base font-bold text-slate-700 sm:text-lg">{tab.judul}</h3>
                {gambar ? (
                    <a href={`/storage/${gambar}`} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-2xl bg-bg">
                        <img src={`/storage/${gambar}`} alt={tab.judul} loading="lazy" className="w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]" />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white opacity-90 transition group-hover:opacity-100">
                            <i className="bx bx-zoom-in text-base" aria-hidden="true" /> Perbesar
                        </span>
                    </a>
                ) : (
                    <Kosong ikon="bx-sitemap" teks="Bagan belum tersedia" />
                )}
            </div>
        </>
    );
};

const PetaLokasi = ({ wilayah, jumlahPenduduk }) => (
    <div className="mt-6 grid gap-5 lg:grid-cols-5">
        <div className="min-h-80 overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-black/5 lg:col-span-3">
            <iframe
                className="h-full min-h-80 w-full"
                src={PETA_DESA_SRC}
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta lokasi Desa Bonne-bonne"
            />
        </div>

        <div className="flex flex-col gap-5 lg:col-span-2">
            <div className="grid grid-cols-2 gap-4">
                {[
                    { label: 'Luas Wilayah', nilai: wilayah?.luas_wilayah != null ? angka(wilayah.luas_wilayah) : '-', satuan: 'hektare', ikon: 'bx-area' },
                    { label: 'Jumlah Penduduk', nilai: angka(jumlahPenduduk), satuan: 'jiwa', ikon: 'bx-group' },
                ].map((s) => (
                    <div key={s.label} className="rounded-2xl bg-white p-4 shadow-lg ring-1 ring-black/5 sm:p-5">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-xl text-primary">
                            <i className={`bx ${s.ikon}`} aria-hidden="true" />
                        </span>
                        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-500">{s.label}</p>
                        <p className="mt-0.5 text-xl font-bold text-slate-800 sm:text-2xl">
                            {s.nilai} <span className="text-sm font-medium text-slate-500">{s.satuan}</span>
                        </p>
                    </div>
                ))}
            </div>

            <div className="flex-1 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-black/5 sm:p-5">
                <h3 className="flex items-center gap-2 font-bold text-slate-700">
                    <i className="bx bx-map-pin text-xl text-primary" aria-hidden="true" /> Batas Wilayah
                </h3>
                <div className="mt-4 grid grid-cols-3 grid-rows-3 gap-2">
                    <span className="col-start-2 row-start-2 grid place-items-center">
                        <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-3xl text-white shadow-md">
                            <i className="bx bx-compass" aria-hidden="true" />
                        </span>
                    </span>
                    {BATAS.map((b) => (
                        <div key={b.id} className={`${b.posisi} flex flex-col items-center justify-center rounded-xl bg-bg px-1.5 py-2 text-center`}>
                            <span className="flex items-center gap-0.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                                <i className={`bx ${b.ikon} text-sm`} aria-hidden="true" /> {b.label}
                            </span>
                            <span className="mt-0.5 break-words text-xs font-semibold text-slate-700 sm:text-sm">{wilayah?.[b.id] || '-'}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

// props selain judul dimuat susulan (Inertia::defer grup 'profil' di Index::profil)
const Profil = ({ visi_misi, bagan, wilayah, jumlah_penduduk }) => (
    <>
        <Head title="Profil Desa" />
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-24 text-black sm:px-6 md:pt-32 lg:px-8">
            <div className="text-center sm:text-left">
                <h1 className="text-3xl font-bold text-primary lg:text-4xl">Profil Desa</h1>
                <p className="mt-1 text-sm font-medium text-slate-600 sm:text-lg">
                    Desa Bonne-bonne, Kecamatan Limboro, Kabupaten Polewali Mandar, Sulawesi Barat
                </p>
            </div>

            <section className="mt-10" aria-labelledby="judul-visi-misi">
                <div id="judul-visi-misi"><JudulBagian judul="Visi & Misi" sub="Arah dan tujuan pembangunan Desa Bonne-bonne" /></div>
                <Deferred data="visi_misi" fallback={<SkeletonVisiMisi />}>
                    <VisiMisi data={visi_misi} />
                </Deferred>
            </section>

            <section className="mt-14" aria-labelledby="judul-bagan">
                <div id="judul-bagan"><JudulBagian judul="Bagan Desa" sub="Struktur organisasi pemerintahan desa dan Badan Permusyawaratan Desa" /></div>
                <Deferred data="bagan" fallback={<SkeletonBagan />}>
                    <BaganDesa bagan={bagan} />
                </Deferred>
            </section>

            <section className="mt-14" aria-labelledby="judul-peta">
                <div id="judul-peta"><JudulBagian judul="Peta Lokasi Desa" sub="Letak geografis, luas, dan batas wilayah Desa Bonne-bonne" /></div>
                <Deferred data={['wilayah', 'jumlah_penduduk']} fallback={<SkeletonPetaLokasi />}>
                    <PetaLokasi wilayah={wilayah} jumlahPenduduk={jumlah_penduduk} />
                </Deferred>
            </section>
        </div>
    </>
);
Profil.layout = (page) => <MainLayout children={page} />;
export default Profil;
