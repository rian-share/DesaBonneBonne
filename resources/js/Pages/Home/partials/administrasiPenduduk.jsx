const AdministrasiPenduduk = ({ statistik }) => {
    return (<section className="py-8 md:py-12">
        <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold text-primary sm:text-3xl lg:text-4xl">
                Administrasi Penduduk
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-600 sm:text-lg">
                Pengelolaan data dan informasi kependudukan yang lebih efektif dan
                transparan.
            </p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            <div className="flex items-center gap-4 rounded-2xl bg-primary p-4 shadow-lg lg:flex-col lg:items-center lg:text-center lg:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-2xl text-white lg:h-14 lg:w-14 lg:text-3xl">
                    <i className="bx bx-group" />
                </span>
                <div>
                    <p className="text-xl font-bold text-white sm:text-2xl">{statistik.total.toLocaleString('id-ID')}</p>
                    <p className="text-sm font-medium text-slate-100">Penduduk</p>
                </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-primary p-4 shadow-lg lg:flex-col lg:items-center lg:text-center lg:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-2xl text-white lg:h-14 lg:w-14 lg:text-3xl">
                    <i className="bx bx-male" />
                </span>
                <div>
                    <p className="text-xl font-bold text-white sm:text-2xl">{statistik.laki.toLocaleString('id-ID')}</p>
                    <p className="text-sm font-medium text-slate-100">Laki-Laki</p>
                </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-primary p-4 shadow-lg lg:flex-col lg:items-center lg:text-center lg:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-2xl text-white lg:h-14 lg:w-14 lg:text-3xl">
                    <i className="bx bx-female" />
                </span>
                <div>
                    <p className="text-xl font-bold text-white sm:text-2xl">{statistik.perempuan.toLocaleString('id-ID')}</p>
                    <p className="text-sm font-medium text-slate-100">Perempuan</p>
                </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-primary p-4 shadow-lg lg:flex-col lg:items-center lg:text-center lg:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-2xl text-white lg:h-14 lg:w-14 lg:text-3xl">
                    <i className="bx bx-home-alt" />
                </span>
                <div>
                    <p className="text-xl font-bold text-white sm:text-2xl">{statistik.kepala_keluarga.toLocaleString('id-ID')}</p>
                    <p className="text-sm font-medium text-slate-100">Kepala Keluarga</p>
                </div>
            </div>
        </div>
    </section>
    )
}
export default AdministrasiPenduduk