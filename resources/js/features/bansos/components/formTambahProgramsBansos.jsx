import useAddPrograms from "../hooks/useAddPrograms";
import ErrorLabels from "../../../components/errorLabels";
import LoadingSubmit from "../../../components/loadingSubmit";
const FormTambahProgramsBansos = ({ setIsOpenForm }) => {
    const { data, setData, processing, errors, submitData } = useAddPrograms(setIsOpenForm);
    return (
        <form
            onSubmit={submitData}
            className="flex flex-col flex-1 overflow-y-auto scrollbar-thin p-6 space-y-4"
        >
            <div>
                {processing && <LoadingSubmit />}
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Nama Program Bantuan <span className="text-rose-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={data.nama_program}
                        placeholder="Contoh: BLT Dana Desa 2026, PKH, BPNT..."
                        className="w-full p-3 border placeholder:text-slate-400 text-slate-800 border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                        required
                        onChange={e => setData('nama_program', e.target.value.toUpperCase())}
                    />
                    {errors.nama_program && <ErrorLabels error={errors.nama_program} />}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Sumber Dana <span className="text-rose-500">*</span>
                        </label>
                        <select value={data.sumber_dana} onChange={e => setData('sumber_dana', e.target.value)} className="w-full p-3 border border-slate-200 rounded-xl text-slate-800 text-sm bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none">
                            <option value="APBDes">APBDes (Kewenangan Desa)</option>
                            <option value="APBN (Kemensos)">APBN (Kemensos RI)</option>
                            <option value="APBD Provinsi">APBD Provinsi</option>
                            <option value="APBD Kabupaten">APBD Kabupaten</option>
                            <option value="Lainnya">Lainnya / Swasta</option>
                        </select>
                        {errors.sumber_dana && <ErrorLabels error={errors.sumber_dana} />}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Tahun Anggaran <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="number"
                            value={data.tahun}
                            min="2020"
                            max="2035"
                            className="w-full p-3 border text-slate-800 border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                            required
                            onChange={e => setData('tahun', e.target.value)}
                        />
                        {errors.tahun && <ErrorLabels error={errors.tahun} />}
                    </div>
                </div>

                <div>
                    <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-semibold text-slate-700">
                            Kuota Penerima (KK)
                        </label>
                        <span className="text-[11px] text-slate-400 font-normal">
                            (Opsional - Kosongkan jika bansos pusat/tanpa batasan)
                        </span>
                    </div>
                    <input
                        type="number"
                        min="1"
                        value={data.kuota}
                        onChange={e => setData('kuota', e.target.value)}
                        placeholder="Contoh: 50 (Kosongkan jika tidak ada batas kuota)"
                        className="w-full p-3 border placeholder:text-slate-400 text-slate-800 border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                    />
                    {errors.kuota && <ErrorLabels error={errors.kuota} />}
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-auto">
                <button
                    type="button"
                    onClick={() => setIsOpenForm({})}
                    className="px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gray-400/80 hover:bg-gray-400/70 active:scale-[0.98] transition-all cursor-pointer"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/70 active:scale-[0.98] transition-all cursor-pointer shadow-sm shadow-primary/30"
                >
                    Simpan Program
                </button>
            </div>
        </form>)
}
export default FormTambahProgramsBansos