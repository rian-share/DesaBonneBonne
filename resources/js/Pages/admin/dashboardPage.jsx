import AdminLayout from '../../Layouts/adminLayout';
const DashboardPage = ({ flash = undefined }) => {
    return (
        // shortcut: dashboard belum berisi ringkasan data, isi kartu statistik saat kebutuhannya sudah jelas
        <div className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-2xs">
            <h1 className="text-lg font-extrabold text-stone-800 sm:text-xl">Dashboard</h1>
            <p className="mt-1 text-sm text-stone-500">Selamat datang di panel admin Desa Bonne-bonne.</p>
        </div>
    )
};
DashboardPage.layout = (c) => <AdminLayout children={c} />
export default DashboardPage;
