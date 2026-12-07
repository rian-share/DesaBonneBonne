import { Deferred, Head } from '@inertiajs/react';
import MainLayout from '../../../Layouts/mainLayout';
import SecondLayout from '../../../Layouts/secondLayout';
import { angka, persen } from '../../../features/infografis/kartu';
import CekPenerimaBansos from './partials/cekPenerimaBansos';
import KartuProgram from './partials/kartuProgram';
import { Donat, PenerimaKuota, SebaranDusun } from './partials/grafikBansos';
import SkeletonBansos from './partials/skeletonBansos';
import { JudulBagian } from './partials/umum';

const Sorotan = ({ ikon, label, nilai, ket, children }) => (
    <div className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-black/5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-xl text-primary"><i className={`bx ${ikon}`} aria-hidden="true" /></span>
        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
        <p className="mt-0.5 text-2xl font-black text-slate-900 tabular-nums">{nilai}</p>
        <p className="text-xs text-slate-500">{ket}</p>
        {children}
    </div>
);

const Kosong = ({ judul, pesan }) => (
    <div className="mt-6 rounded-3xl bg-white px-6 py-14 text-center shadow-lg ring-1 ring-black/5">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-4xl text-primary"><i className="bx bx-donate-heart" aria-hidden="true" /></span>
        <p className="mt-4 text-lg font-bold text-slate-800">{judul}</p>
        <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">{pesan}</p>
    </div>
);

const IsiBansos = ({ bansos }) => {
    if (!bansos || bansos.program.length === 0) {
        return <Kosong judul="Data bantuan sosial belum tersedia" pesan="Program dan penerima bansos akan tampil di sini setelah diperbarui oleh pemerintah desa." />;
    }
    const { tahun, program, total_kk, kk_penerima, total_penerima, dusun, jenis_kelamin } = bansos;
    const berkuota = program.filter((p) => p.kuota);
    const kuota = berkuota.reduce((a, p) => a + p.kuota, 0);
    const terisi = berkuota.reduce((a, p) => a + Math.min(p.penerima, p.kuota), 0);
    const sumberDana = Object.entries(program.reduce((a, p) => ({ ...a, [p.sumber_dana]: (a[p.sumber_dana] ?? 0) + p.penerima }), {}))
        .map(([label, nilai]) => ({ label, nilai })).filter((d) => d.nilai > 0).sort((a, b) => b.nilai - a.nilai);

    return (
        <>
            <section className="mt-10">
                <JudulBagian judul={`Ringkasan Bantuan Sosial ${tahun}`} sub="Penerima yang sudah ditetapkan pada program bantuan sosial desa" />
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
                    <Sorotan ikon="bx-group" label="KK Penerima" nilai={angka(kk_penerima)} ket={`${persen(kk_penerima, total_kk)} dari ${angka(total_kk)} KK di desa`} />
                    <Sorotan ikon="bx-receipt" label="Total Penerimaan" nilai={angka(total_penerima)} ket="Satu KK dapat menerima lebih dari satu program" />
                    <Sorotan ikon="bx-package" label="Program Bantuan" nilai={angka(program.length)} ket={`Dari ${new Set(program.map((p) => p.sumber_dana)).size} sumber dana`} />
                    <Sorotan ikon="bx-pie-chart-alt-2" label="Kuota Terisi" nilai={kuota ? persen(terisi, kuota) : '-'} ket={kuota ? `${angka(terisi)} dari ${angka(kuota)} kuota` : 'Program tanpa batas kuota'}>
                        {kuota > 0 && <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-primary" style={{ width: `${(terisi / kuota) * 100}%` }} /></div>}
                    </Sorotan>
                </div>
            </section>

            <section className="mt-10">
                <JudulBagian judul={`Program Bantuan Sosial ${tahun}`} sub="Daftar program beserta sumber dana dan keterisian kuota" />
                <KartuProgram program={program} />
            </section>

            <section className="mt-10">
                <JudulBagian judul="Statistik Penerima Bansos" sub="Sebaran penerima berdasarkan program, wilayah, sumber dana, dan jenis kelamin" />
                {total_penerima === 0 ? (
                    <Kosong judul="Belum ada penerima yang ditetapkan" pesan="Grafik akan tampil setelah penerima bansos tahun ini ditetapkan oleh pemerintah desa." />
                ) : (
                    <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
                        <PenerimaKuota program={program} />
                        <SebaranDusun dusun={dusun} />
                        <Donat judul="Berdasarkan Sumber Dana" sub="Jumlah penerimaan menurut asal anggaran" data={sumberDana} satuan="penerimaan" />
                        <Donat judul="Berdasarkan Jenis Kelamin" sub="Jenis kelamin penerima tercatat" data={jenis_kelamin.map((j) => ({ label: j.label, nilai: j.jumlah }))} satuan="orang" />
                    </div>
                )}
            </section>

            <p className="mt-6 flex items-start justify-center gap-1.5 text-center text-xs text-slate-500">
                <i className="bx bx-info-circle mt-px" aria-hidden="true" />
                Hanya menghitung penerima berstatus Terdaftar (sudah ditetapkan). Data ditampilkan secara agregat tanpa identitas penerima.
            </p>
        </>
    );
};

const Bansos = ({ bansos }) => (
    <>
        <Head title="Infografis Bansos" />
        <div className="mx-auto mb-12 w-full md:w-[95%]">
            <CekPenerimaBansos />
            <Deferred data="bansos" fallback={<SkeletonBansos />}>
                <IsiBansos bansos={bansos} />
            </Deferred>
        </div>
    </>
);
Bansos.layout = [MainLayout, SecondLayout];
export default Bansos;
