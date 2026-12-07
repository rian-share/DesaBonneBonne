import { Link, usePage } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { route } from "ziggy-js";
import LoginForm from "../features/authentication/components/loginForm";
import TemplateForm from "./templateForm";
import { AnimatePresence } from "framer-motion";

const LOGO = "/img/Logo_Kementerian_Desa_dan_Pembangunan_Daerah_Tertinggal_Republik_Indonesia_(2024).svg.webp";

const Navbar = () => {
    const [isOpen, setOpen] = useState(false);
    const toggleMenu = () => setOpen((prev) => !prev);
    const closeMenu = () => setOpen(false);
    const [openFormLogin, setOpenFormLogin] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { errors:{auth}, user } = usePage().props;
    const links = [
        { label: "Home", href: "/", active: route().current("home") },
        { label: "Profil Desa", href: route("profil"), active: route().current("profil") },
        { label: "Infografis", href: route("infografis.penduduk"), active: route().current("infografis.*") && !route().current("infografis.indeks.desa") },
        { label: "Listing", href: "#" },
        { label: "Indeks Desa", href: route("infografis.indeks.desa"), active: route().current("infografis.indeks.desa") },
        { label: "Berita", href: route("berita.index"), active: route().current("berita.*") },
        { label: "PPID", href: route("ppid"), active: route().current("ppid") },
    ];

    useEffect(() => {
        if (auth) setOpenFormLogin(true);
        const handleScroll = () => user ? location.pathname('admin.dashboardPage'):setScrolled(window.scrollY > 200);
        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const solid = scrolled || !route().current("home");

    return (
        <nav className="fixed top-0 z-50 w-full font-inter">
            <div
                className={`mx-auto mt-3 flex w-[95%] max-w-screen-xl items-center justify-between gap-4 rounded-full border px-3 py-2 transition-all duration-500 md:px-4 md:py-2.5 ${
                    solid
                        ? "border-white/20 bg-primary/90 shadow-lg shadow-primary/30 backdrop-blur-md"
                        : "border-white/20 bg-white/10 backdrop-blur-sm"
                }`}
            >
                <button
                    onClick={() =>setOpenFormLogin(true)}
                    className="group flex shrink-0 cursor-pointer items-center gap-3 rounded-full py-0.5 pl-0.5 pr-3 text-left"
                >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm ring-2 ring-white/40 transition-transform duration-300 group-hover:scale-105 md:h-11 md:w-11">
                        <img src={LOGO} className="h-7 w-7 md:h-8 md:w-8" alt="Logo Desa" />
                    </span>
                    <span className="leading-tight">
                        <span className="block whitespace-nowrap text-sm font-bold tracking-wide text-white md:text-base">
                            Desa Bonne-Bonne
                        </span>
                        <span className="block text-[10px] font-medium text-white/75 md:text-xs">
                            Kabupaten Polewali Mandar
                        </span>
                    </span>
                </button>

                {/* Menu Desktop */}
                <div className="hide-scrollbar hidden min-w-0 items-center gap-1 overflow-x-auto rounded-full bg-black/10 p-1 md:flex">
                    {links.map(({ label, href, active }) => (
                        <Link
                            key={label}
                            href={href}
                            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-300 lg:px-5 ${
                                active
                                    ? "bg-white text-primary shadow-md"
                                    : "text-white/90 hover:bg-white/15 hover:text-white"
                            }`}
                        >
                            {label}
                        </Link>
                    ))}
                </div>

                <button
                    onClick={toggleMenu}
                    type="button"
                    aria-expanded={isOpen}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white md:hidden"
                >
                    <span className="sr-only">Buka menu</span>
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeWidth={2} d="M4 7h16M4 12h16M10 17h10" />
                    </svg>
                </button>
            </div>

            {/* Backdrop (mobile) */}
            <div
                onClick={closeMenu}
                className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
                    isOpen ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
            />

            <aside
                className={`fixed right-0 top-0 z-50 flex h-screen w-72 flex-col rounded-l-3xl bg-primary shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
                    isOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <div className="flex items-center justify-between border-b border-white/15 px-5 py-5">
                    <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm">
                            <img src={LOGO} className="h-7 w-7" alt="Logo Desa" />
                        </span>
                        <div className="leading-tight">
                            <p className="text-sm font-bold text-white">Desa Bonne-Bonne</p>
                            <p className="text-[11px] text-white/75">Kab. Polewali Mandar</p>
                        </div>
                    </div>
                    <button
                        onClick={closeMenu}
                        className="rounded-full bg-white/15 p-2 text-white transition-colors hover:bg-white/25"
                    >
                        <span className="sr-only">Tutup menu</span>
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <ul className="flex-1 space-y-1.5 overflow-y-auto scrollbar-thin px-4 py-5 font-medium">
                    {links.map(({ label, href, active }) => (
                        <li key={label}>
                            <Link
                                href={href}
                                onClick={closeMenu}
                                className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${
                                    active
                                        ? "bg-white font-semibold text-primary shadow-md"
                                        : "text-white/90 hover:translate-x-1 hover:bg-white/10 hover:text-white"
                                }`}
                            >
                                {label}
                                <svg className="h-4 w-4 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </li>
                    ))}
                </ul>

                <p className="border-t border-white/15 px-5 py-4 text-center text-[11px] text-white/60">
                    © {new Date().getFullYear()} Pemerintah Desa Bonne-Bonne
                </p>
            </aside>

            <AnimatePresence>
                {openFormLogin && (
                    <TemplateForm
                        key={"form-login"}
                        Components={LoginForm}
                        setIsOpenForm={setOpenFormLogin}
                        title={"Portal Akun Perangkat Desa"}
                        body={"Silakan masuk menggunakan kredensial resmi yang terdaftar pada administrator sistem."}
                    />
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
