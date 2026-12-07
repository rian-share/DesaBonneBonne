import { rupiah } from '../../../../features/infografis/kartu';
import PilihTahun from '../../../../features/infografis/pilihTahun';

const Naik = () => (
    <svg className="h-3.5 w-3.5 fill-current text-emerald-600" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5l5.5 7H2.5L8 3.5z" /></svg>
);
const Turun = () => (
    <svg className="h-3.5 w-3.5 fill-current text-red-600" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 12.5L2.5 5.5h11L8 12.5z" /></svg>
);

const DanaDesa = ({ ringkasan, daftarTahun, tahun, setTahun }) => (
    <div className="mx-auto mt-10 lg:w-[95%] xl:w-[90%] 2xl:w-[80%]">
        <div>
            <h1 className="text-4xl font-bold text-primary">APB Desa Bonne-Bonne Tahun {tahun}</h1>
            <p className="text-lg font-semibold text-black">
                Desa Bonne-Bonne, Kecamatan Mapilli, Kabupaten Polewali Mandar, Provinsi Sulawesi Barat
            </p>
        </div>
        <PilihTahun daftarTahun={daftarTahun} tahun={tahun} setTahun={setTahun} />
        <div className="flex w-full flex-col gap-3 md:grid md:grid-cols-2">
            <div className="rounded-md border border-gray-200 bg-white p-3.5 shadow-sm">
                <div className="mb-1 flex items-center gap-2"><Naik /><span className="text-sm font-bold text-gray-600">Pendapatan</span></div>
                <div className="text-2xl font-extrabold tracking-tight text-emerald-600">{rupiah(ringkasan.pendapatan)}</div>
            </div>
            <div className="rounded-md border border-gray-200 bg-white p-3.5 shadow-sm">
                <div className="mb-1 flex items-center gap-2"><Turun /><span className="text-sm font-bold text-gray-600">Belanja</span></div>
                <div className="text-2xl font-extrabold tracking-tight text-red-600">{rupiah(ringkasan.belanja)}</div>
            </div>
            <div className="col-span-2 divide-y divide-gray-200 rounded-md border border-gray-200 bg-white shadow-sm">
                <div className="p-3.5 text-base font-bold text-gray-700">Pembiayaan</div>
                <div className="md:grid md:grid-cols-2">
                    <div className="p-3.5 md:border-r md:border-gray-200">
                        <div className="mb-1 flex items-center gap-2"><Naik /><span className="text-sm font-bold text-gray-600">Penerimaan</span></div>
                        <div className="text-2xl font-extrabold tracking-tight text-emerald-600">{rupiah(ringkasan.penerimaan)}</div>
                    </div>
                    <div className="p-3.5">
                        <div className="mb-1 flex items-center gap-2"><Turun /><span className="text-sm font-bold text-gray-600">Pengeluaran</span></div>
                        <div className="text-2xl font-extrabold tracking-tight text-red-600">{rupiah(ringkasan.pengeluaran)}</div>
                    </div>
                </div>
                <div className="flex items-center justify-center gap-2 rounded-md border border-gray-200 bg-white p-4 shadow-sm">
                    <span className="text-base font-bold text-gray-600">Surplus/Defisit</span>
                    <span className="text-2xl font-extrabold text-gray-700">{rupiah(ringkasan.surplus_defisit)}</span>
                </div>
            </div>
        </div>
    </div>
);
export default DanaDesa;
