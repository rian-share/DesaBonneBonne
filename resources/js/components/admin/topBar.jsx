import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  LogOut,
  Shield,
  CreditCard,
  UserCheck,
} from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import NotificationOverlay from '../../features/notification/components/NotificationOverlay';
import { ContextBell } from '../../features/notification/ContextBell';
import { usePage } from '@inertiajs/react';
const TopBar = ({
  setSidebarOpen,
  sidebarCollapsed,
  setSidebarCollapsed,
  searchQuery,
  setSearchQuery,
  setNotificationsOpen,
  profileMenuOpen,
  setProfileMenuOpen,
}) => {
  const { notifUser, notifBelumDibaca } = usePage().props
  console.log('notifUser', notifUser)
  const [showNotifications, setShowNotifications] = useState(false);
  return (
    <header className="h-16 bg-primary border-b border-white/10 flex items-center justify-between px-4 lg:px-6 z-30 backdrop-blur-md sticky top-0 shrink-0 text-white">
      {/* Sisi Kiri: Toggles & Input Pencarian */}
      <div className="flex items-center gap-3 lg:gap-4 flex-1 max-w-xl">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-xl text-white hover:bg-white/10 lg:hidden focus:outline-none transition-colors"
          aria-label="Buka sidebar"
        >   
          <Menu className="w-5 h-5 text-white" />
        </button>

        {/* Toggle Desktop Collapse */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="hidden lg:flex p-2 rounded-xl text-white hover:bg-white/10 focus:outline-none transition-colors"
          title={sidebarCollapsed ? "Perluas Sidebar" : "Kecilkan Sidebar"}
        >
          <Menu className="w-5 h-5 text-bg" />
        </button>

        {/* Input Pencarian */}
        <div className="relative w-full max-w-xs sm:max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-bg" />
          <input
            type="text"
            placeholder="Cari sesuatu... (Ctrl + K)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 outline-none focus:bg-white focus:text-slate-800 focus:placeholder-slate-400 focus:border-white focus:ring-2 focus:ring-white/30 transition-all"
          />
        </div>
      </div>

      {/* Sisi Kanan: Action Buttons & Dropdowns */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Dropdown Notifikasi */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
            }}
            className="relative p-2.5 rounded-xl text-white hover:bg-white/10 transition-colors"
            title="Notifikasi"
          >
            <Bell className="w-5 h-5 text-bg" />
            {notifBelumDibaca > 0 && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-primary animate-pulse" />
            )}
          </button>

          {/* Panel Dropdown Notifikasi (Tetap Menggunakan Latar Putih & Teks Gelap) */}
          <AnimatePresence>
            {showNotifications && (
              <ContextBell.Provider value={setShowNotifications}>
                <NotificationOverlay
                  key={'showNotification'}
                  onClose={() => setShowNotifications(false)}
                  notifications={notifUser}
                  belum_dibaca={notifBelumDibaca}
                />
              </ContextBell.Provider>
            )}
          </AnimatePresence>
        </div>

        {/* Dropdown Menu Profil */}
        <div className="relative">
          <button
            onClick={() => {
              setProfileMenuOpen(!profileMenuOpen);
              setNotificationsOpen(false);
            }}
            className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-white/10 transition-colors text-white"
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
              alt="Sarah Jenkins"
              className="w-8 h-8 rounded-lg object-cover ring-2 ring-white/30"
            />
            <div className="hidden md:block text-left">
              <p className="text-xs font-semibold leading-none text-white">Sarah J.</p>
              <p className="text-[10px] text-white/70 mt-0.5">Admin</p>
            </div>
            <ChevronDown className="w-4 h-4 text-white/80 hidden sm:block" />
          </button>

          {/* Panel Dropdown Profil (Tetap Menggunakan Latar Putih & Teks Gelap) */}
          {profileMenuOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 transition-all text-slate-800">
              <div className="px-3 py-2 border-b border-slate-100">
                <p className="text-xs font-semibold text-slate-800">Sarah Jenkins</p>
                <p className="text-[11px] text-slate-400 truncate">sarah.j@company.com</p>
              </div>
              <div className="py-1">
                <button className="w-full text-left px-3 py-2 text-xs text-slate-700 rounded-xl hover:bg-slate-100 flex items-center gap-2.5">
                  <UserCheck className="w-4 h-4 text-slate-400" /> Profil Saya
                </button>
                <button className="w-full text-left px-3 py-2 text-xs text-slate-700 rounded-xl hover:bg-slate-100 flex items-center gap-2.5">
                  <CreditCard className="w-4 h-4 text-slate-400" /> Langganan
                </button>
                <button className="w-full text-left px-3 py-2 text-xs text-slate-700 rounded-xl hover:bg-slate-100 flex items-center gap-2.5">
                  <Shield className="w-4 h-4 text-slate-400" /> Keamanan
                </button>
              </div>
              <div className="pt-1 border-t border-slate-100">
                <button className="w-full text-left px-3 py-2 text-xs rounded-xl text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 font-medium">
                  <LogOut className="w-4 h-4" /> Keluar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopBar;