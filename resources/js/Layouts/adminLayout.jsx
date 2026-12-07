import { useState, useEffect } from "react";
import NavBar from "../components/admin/navBar";
import TopBar from "../components/admin/topBar";
import { usePage } from "@inertiajs/react";
import Alert from "../utils/alertRequest";
const AdminLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const {alert} = usePage().props.errors;
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'Pesanan Baru #4982', time: '5 menit lalu', read: false },
        { id: 2, title: 'Server CPU Usage > 85%', time: '20 menit lalu', read: false },
        { id: 3, title: 'Pembayaran Diterima', time: '1 jam lalu', read: true },
    ]);

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    useEffect(
        _ => {
            if (alert) Alert.alertError(alert)
        }, []
    )

    return (
        <div className="min-h-screen font-sans bg-slate-50 text-slate-800">
            <div className="flex h-screen overflow-hidden">

                {/* 1. Sidebar */}
                <NavBar
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                    sidebarCollapsed={sidebarCollapsed}
                />

                {/* Kolom Kanan Utama */}
                <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

                    {/* 2. Topbar */}
                    <TopBar
                        setSidebarOpen={setSidebarOpen}
                        sidebarCollapsed={sidebarCollapsed}
                        setSidebarCollapsed={setSidebarCollapsed}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        notifications={notifications}
                        notificationsOpen={notificationsOpen}
                        setNotificationsOpen={setNotificationsOpen}
                        profileMenuOpen={profileMenuOpen}
                        setProfileMenuOpen={setProfileMenuOpen}
                        markAllAsRead={markAllAsRead}
                    />

                    {/* 3. MainContent */}
                    <main className="flex-1 overflow-y-auto scrollbar-thin p-4 sm:p-6 lg:p-8 space-y-6 bg-bg">
                        {children}
                    </main>

                </div>

            </div>
        </div>
    )
}
export default AdminLayout;