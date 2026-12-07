import {
    X,
    LogOut,
    Landmark,
    UserCog,
    FileSignature,
    Users,
    LayoutDashboard,
    Map,
    MessageSquareQuote,
    MessageSquareWarning,
    LayoutTemplate,
    FileText,
    Gauge,
    Target
} from 'lucide-react';
import { route } from 'ziggy-js';
import { Link, router } from '@inertiajs/react';
import Swal from 'sweetalert2';
import Alert from '../../utils/alertRequest';
const handleLogout = () => Swal.fire({
    title: 'Keluar?',
    text: 'Anda yakin ingin keluar?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Ya',
    cancelButtonText: 'Batal',
    reverseButtons: true,
    buttonsStyling: false,
    customClass: {
        popup: 'bg-bg text-gray-800 rounded-2xl',
        confirmButton: 'bg-primary text-white px-6 py-2 rounded-lg mx-1',
        cancelButton: 'bg-red-600 text-white px-6 py-2 rounded-lg mx-1',
    },
}).then((result) => {
    if (result.isConfirmed) {
        router.get(route('user.logout'),{}, {
            onSuccess: page => {
                const { status, message } = page.props.flash;
                if (status) {
                    Alert.alertSuccess(message)
                } else {
                    Alert.alertError(message)
                }
            }
        })
    }
});

const NavItem = ({ icon: Icon, label, routeName, active, collapsed }) => {
    const isActive = active ?? (routeName ? route().current(routeName) : false);
    const className = `
        w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group
        ${isActive ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}
        ${collapsed ? 'lg:justify-center lg:px-2' : ''}
    `;
    // collapsed hanya berlaku di desktop (lg); di mobile sidebar selalu lebar penuh
    const content = (
        <>
            <Icon className={`w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-primary'}`} />
            <span className={`truncate ${collapsed ? 'lg:hidden' : ''}`}>{label}</span>
        </>
    );
    const title = collapsed ? label : undefined;

    return routeName
        ? <Link href={route(routeName)} title={title} className={className}>{content}</Link>
        : <button type="button" title={title} className={className}>{content}</button>;
};

const NavSection = ({ title, collapsed, children }) => (
    <div className="space-y-2">
        <span className={`block px-1 font-semibold font-inter text-sm text-gray-500 ${collapsed ? 'lg:text-center' : ''}`}>
            {title}
        </span>
        <div className="p-2 rounded-xl bg-white/30 shadow-sm space-y-1">
            {children}
        </div>
    </div>
);

const NavBar = ({
    sidebarOpen,
    setSidebarOpen,
    sidebarCollapsed,
}) => {

    return (
        <>
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden transition-opacity"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
            <aside
                className={`
          fixed lg:static inset-y-0 left-0 z-50 flex flex-col justify-between h-dvh lg:h-full
          bg-bg  border-r border-slate-200 transition-all duration-300 ease-in-out shrink-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${sidebarCollapsed ? 'lg:w-28' : 'lg:w-64'}
          w-64 shadow-xl lg:shadow-none
        `}
            >
                <div className="relative flex items-center justify-center h-28 px-4 border-b border-slate-200/80 shrink-0">
                    <div className="flex flex-col items-center justify-center">
                        <div className='p-2 rounded-full ring-1 ring-primary bg-transparent'>
                            <img className={`${sidebarCollapsed ? 'w-8 h-8' : 'w-10 h-10'}`} src='/img/Logo_Kementerian_Desa_dan_Pembangunan_Daerah_Tertinggal_Republik_Indonesia_(2024).svg.webp' />
                        </div>
                        <span className={`text-lg font-bold bg-primary bg-clip-text text-transparent whitespace-nowrap ${sidebarCollapsed ? 'lg:hidden' : ''}`}>
                            Bonne-Bonne
                        </span>
                    </div>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
                        aria-label="Tutup sidebar"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="px-3 py-4 space-y-5 overflow-y-auto scrollbar-thin flex-1 min-h-0">
                    <NavSection title="Utama" collapsed={sidebarCollapsed}>
                        <NavItem icon={LayoutDashboard} label="Dashboard" active collapsed={sidebarCollapsed} />
                    </NavSection>

                    <NavSection title="Sistem" collapsed={sidebarCollapsed}>
                        <NavItem icon={UserCog} label="Manajemen User & Aparatur" collapsed={sidebarCollapsed} />
                    </NavSection>

                    <NavSection title="Layanan" collapsed={sidebarCollapsed}>
                        <NavItem icon={FileSignature} label="Layanan Penyuratan Digital" collapsed={sidebarCollapsed} />
                        <NavItem icon={MessageSquareWarning} label="Pengaduan Masyarakat" routeName="admin.layanan.pengaduan" collapsed={sidebarCollapsed} />
                        <NavItem icon={Users} label="Kependudukan & Bansos" routeName="admin.layanan.kependudukan" collapsed={sidebarCollapsed} />
                        <NavItem icon={Map} label="Listing & Peta Interaktif" routeName="admin.listings" collapsed={sidebarCollapsed} />
                        <NavItem icon={FileText} label="Dokumen & Informasi PPID" routeName="admin.ppid" collapsed={sidebarCollapsed} />
                        <NavItem icon={Landmark} label="Tranparansi & Keuangan" routeName="admin.apbs" collapsed={sidebarCollapsed} />
                    </NavSection>

                    <NavSection title="Publikasi" collapsed={sidebarCollapsed}>
                        <NavItem icon={LayoutTemplate} label="CMS & Publikasi Portal" routeName="admin.cms" collapsed={sidebarCollapsed} />
                        <NavItem icon={Gauge} label="Indeks Desa" routeName="admin.indeks.desa" collapsed={sidebarCollapsed} />
                        <NavItem icon={Target} label="SDGs Desa" routeName="admin.sdgs.desa" collapsed={sidebarCollapsed} />
                        <NavItem icon={MessageSquareQuote} label="Pengaduan & Aspirasi Warga" collapsed={sidebarCollapsed} />
                    </NavSection>
                </nav>

                <div className="p-3 border-t border-slate-200/80 shrink-0">
                    <div className={`
            flex items-center gap-3 p-2 rounded-xl bg-slate-100/80 transition-colors
            ${sidebarCollapsed ? 'lg:justify-center' : ''}
          `}>
                        <img
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
                            alt="Profile Avatar"
                            className="w-9 h-9 rounded-lg object-cover ring-2 ring-indigo-500/20 shrink-0"
                        />
                        <div className={`flex-1 min-w-0 ${sidebarCollapsed ? 'lg:hidden' : ''}`}>
                            <p className="text-xs font-semibold text-slate-800 truncate">Sarah Jenkins</p>
                            <p className="text-[11px] text-slate-500 truncate">sarah@company.com</p>
                        </div>
                        <button
                            title="Keluar"
                            onClick={handleLogout}
                            className={`p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors ${sidebarCollapsed ? 'lg:hidden' : ''}`}
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default NavBar;
