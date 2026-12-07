import { Link } from "@inertiajs/react";

const navLinks = [
  "Profil Desa",
  "Pemerintahan Desa",
  "Layanan Masyarakat",
  "Transparansi APBDesa",
  "SDGs Desa",
];

const socials = [
  { label: "Facebook", icon: "bxl-facebook" },
  { label: "Instagram", icon: "bxl-instagram" },
  { label: "YouTube", icon: "bxl-youtube" },
  { label: "WhatsApp", icon: "bxl-whatsapp" },
];

const Heading = ({ children }) => (
  <h2 className="mb-4 border-b border-white/30 pb-3 text-xs font-bold uppercase tracking-wider text-white">
    {children}
  </h2>
);

const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto w-full max-w-screen-xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="flex flex-col gap-6 border-b border-white/30 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/img/Logo_Kementerian_Desa_dan_Pembangunan_Daerah_Tertinggal_Republik_Indonesia_(2024).svg.webp"
              className="h-14 w-auto object-contain"
              alt="Logo Desa Bonne-bonne"
            />
            <div className="border-l border-white/30 pl-4">
              <span className="block text-xl font-bold tracking-wide text-white">
                Desa Bonne-bonne
              </span>
              <p className="text-xs text-white/85">
                Kec. Limboro, Kab. Polewali Mandar
              </p>
              <p className="text-xs text-white/85">Sulawesi Barat, 91353</p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/85 sm:text-right">
            Portal resmi Pemerintah Desa Bonne-bonne sebagai pusat informasi,
            transparansi publik, dan layanan digital masyarakat desa.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 pt-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/30">
          <nav className="md:pr-8" aria-label="Navigasi footer">
            <Heading>Navigasi Utama</Heading>
            <ul className="text-sm font-medium">
              {navLinks.map((label) => (
                <li key={label} className="border-b border-white/15 last:border-0">
                  <Link
                    href="#"
                    className="flex items-center justify-between py-2.5 text-white/85 transition-colors hover:text-white"
                  >
                    {label}
                    <i className="bx bx-right-arrow-alt text-base opacity-60" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:px-8">
            <Heading>Jam Pelayanan</Heading>
            <ul className="text-sm">
              <li className="flex justify-between border-b border-white/15 py-2.5">
                <span className="text-white/85">Senin - Kamis:</span>
                <span className="font-semibold text-white">08:00 - 15:30 WITA</span>
              </li>
              <li className="flex justify-between border-b border-white/15 py-2.5">
                <span className="text-white/85">Jumat:</span>
                <span className="font-semibold text-white">08:00 - 11:30 WITA</span>
              </li>
              <li className="flex justify-between py-2.5">
                <span className="text-white/85">Sabtu - Minggu:</span>
                <span className="font-semibold uppercase tracking-wide text-white underline decoration-white/50 underline-offset-4">
                  Tutup
                </span>
              </li>
            </ul>
          </div>

          <div className="md:pl-8">
            <Heading>Kontak Kantor Desa</Heading>
            <ul className="text-sm text-white/85">
              <li className="flex items-start gap-3 border-b border-white/15 py-2.5">
                <i className="bx bx-map-pin mt-0.5 shrink-0 text-base text-white" aria-hidden="true" />
                <span className="leading-relaxed">
                  Jl. Poros Limboro, Desa Bonne-bonne, Kec. Limboro, Kab. Polewali Mandar
                </span>
              </li>
              <li className="flex items-center gap-3 border-b border-white/15 py-2.5">
                <i className="bx bx-envelope shrink-0 text-base text-white" aria-hidden="true" />
                <span className="break-all">pemdes.tandassura@gmail.com</span>
              </li>
              <li className="flex items-center gap-3 py-2.5">
                <i className="bx bx-phone shrink-0 text-base text-white" aria-hidden="true" />
                <span>+62 812-3456-7890</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-8 border-white/30" />

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <span className="text-center text-xs text-white/85 sm:text-left">
            © {new Date().getFullYear()} Pemerintah Desa Bonne-bonne. Hak Cipta Dilindungi.
          </span>
          <div className="flex">
            {socials.map(({ label, icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="-ml-px flex h-9 w-9 items-center justify-center border border-white/40 text-white transition-colors first:ml-0 hover:bg-white hover:text-primary"
              >
                <i className={`bx ${icon} text-lg`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
