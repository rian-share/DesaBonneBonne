import { useState } from "react";
import KelolaBerita from "./partials/kelolaBerita";
import ProfilBeranda from "./partials/profilBeranda";
import KelolaGaleri from "./partials/kelolaGaleri";
import KelolaPotensi from "./partials/kelolaPotensi";
import AdminLayout from "../../../Layouts/adminLayout";
import { router } from "@inertiajs/react";
import { Images, LayoutTemplate, MonitorSmartphone, Newspaper, Sprout } from "lucide-react";
const CMS = () => {
    const [activeTab, setActiveTab] = useState('berita');

    const tabs = [
        { id: 'berita', label: 'Kelola Berita', Icon: Newspaper },
        { id: 'galeri', label: 'Galeri Media', Icon: Images },
        { id: 'potensi', label: 'Potensi Desa', Icon: Sprout },
        { id: 'beranda_profil', label: 'Pengaturan Beranda & Profil Desa', Icon: LayoutTemplate },
    ];

    return (
        <div className="space-y-6">
            {/* Header Halaman: ringan, tanpa latar, agar warna utama pekat hanya ada di isi tab */}
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary grid place-items-center shrink-0">
                    <MonitorSmartphone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                    <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-stone-800 leading-snug">CMS & Publikasi Portal</h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                        Manajemen artikel berita serta pengaturan elemen visual beranda desa
                    </p>
                </div>
            </div>

            <div className="space-y-4">
                {/* Navigasi Tab: kartu tersendiri, tab aktif berwarna utama penuh */}
                <div
                    role="tablist"
                    aria-label="Bagian CMS"
                    className="bg-white rounded-3xl border border-stone-200/80 shadow-2xs p-2 flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-2 overflow-x-auto scrollbar-none"
                >
                    {tabs.map(({ id, label, Icon }) => {
                        const aktif = activeTab === id;
                        return (
                            <button
                                key={id}
                                type="button"
                                role="tab"
                                aria-selected={aktif}
                                onClick={() => setActiveTab(id)}
                                className={`shrink-0 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-left text-xs sm:text-sm font-bold whitespace-nowrap sm:whitespace-normal transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${aktif
                                    ? 'bg-primary text-bg shadow-2xs'
                                    : 'text-stone-600 hover:bg-stone-50 hover:text-stone-800'
                                    }`}
                            >
                                <span className={`w-8 h-8 rounded-xl grid place-items-center shrink-0 ${aktif ? 'bg-bg/15' : 'bg-primary/10 text-primary'}`}>
                                    <Icon className="w-4 h-4" />
                                </span>
                                <span className="leading-snug">{label}</span>
                            </button>
                        );
                    })}
                </div>

                <div key={activeTab} className="animate-fadeIn">
                    {/* Konten Tab */}
                    {activeTab === 'berita' && <KelolaBerita />}
                    {activeTab === 'galeri' && <KelolaGaleri />}
                    {activeTab === 'potensi' && <KelolaPotensi />}
                    {activeTab === 'beranda_profil' && <ProfilBeranda />}
                </div>
            </div>
        </div>
    );
}
CMS.layout = (c) => <AdminLayout children={c} />
export default CMS;