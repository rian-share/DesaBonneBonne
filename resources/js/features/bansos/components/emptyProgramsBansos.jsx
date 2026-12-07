const EmptyProgramsBansos = ({ setIsOpenForm }) => {
    return (<div className="flex flex-col flex-1 overflow-y-auto scrollbar-thin p-6 space-y-6 justify-between text-center">
        <div className="flex flex-col items-center justify-center my-auto space-y-3 py-8">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-500 shadow-sm">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-8 h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                    />
                </svg>
            </div>

            <div className="space-y-1 max-w-sm">
                <h3 className="text-base font-bold text-slate-800">
                    Belum Ada Program Bantuan
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                    Data usulan belum bisa ditambahkan karena belum ada Program Bansos yang terdaftar di sistem. Buat program bantuan terlebih dahulu untuk melanjutkan.
                </p>
            </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-auto">
            <button
                type="button"
                onClick={() => setIsOpenForm({})}
                className="px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gray-400/80 hover:bg-gray-400/70 active:scale-[0.98] transition-all cursor-pointer"
            >
                Tutup
            </button>
                <button
                    type="button"
                    onClick={_ => setIsOpenForm({
                        tabActive: 'tambahPrograms',
                        title: '   Tambah Program Bansos Baru',
                        subTitle: 'Masukkan master data program bantuan sosial beserta sumber dana dan alokasi kuota'
                    })}
                    className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/70 active:scale-[0.98] transition-all cursor-pointer shadow-sm shadow-primary/30"
                >
                    + Buat Program Baru
                </button>
        </div>
    </div>)
}
export default EmptyProgramsBansos;