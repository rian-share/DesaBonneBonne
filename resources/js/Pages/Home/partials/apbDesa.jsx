import { Link } from "@inertiajs/react";
import { route } from "ziggy-js";
import format from "../../../utils/format";

// dibulatkan: formatRupiah bawaan tidak menangani desimal
const rupiah = (n) => format.formatRupiah(Math.round(n));

const ApbDesa = ({ apbs }) => {
  if (!apbs) return null;
  const defisit = apbs.surplus_defisit < 0;
  return (
    <section className="py-8 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div data-aos="zoom-in" className="order-2 flex justify-center md:order-1">
            <img
              src="/img/apbDesa.png"
              alt="Ilustrasi APB Desa"
              className="h-auto hidden md:block w-full max-w-md sm:max-w-lg md:max-w-2xl object-contain drop-shadow-md"
            />
          </div>

          <div className="order-1 md:order-2 flex flex-col items-center text-center md:items-start md:text-left">
            <h2
              data-aos="zoom-in"
              className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl lg:text-4xl"
            >
              APB Desa
            </h2>
            <p
              data-aos="zoom-in"
              className="mt-2 text-sm font-medium text-slate-600 sm:text-base leading-relaxed max-w-xl"
            >
              Akses cepat dan transparan terhadap APB Desa serta proyek pembangunan, Tahun Anggaran {apbs.tahun}.
            </p>

            <div
              data-aos="zoom-in"
              className="mt-6 w-full rounded-3xl bg-primary/10 p-4 sm:p-6 border border-primary/20 backdrop-blur-sm"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <div className="flex flex-col justify-between rounded-2xl bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md border border-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Pendapatan
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 shrink-0">
                      <i className="bx bx-trending-up text-lg" />
                    </div>
                  </div>
                  <p className="mt-3 text-right text-base font-extrabold text-slate-800 sm:text-lg lg:text-xl break-words">
                    {rupiah(apbs.pendapatan)}
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-2xl bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md border border-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Belanja
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-600 shrink-0">
                      <i className="bx bx-trending-down text-lg" />
                    </div>
                  </div>
                  <p className="mt-3 text-right text-base font-extrabold text-slate-800 sm:text-lg lg:text-xl break-words">
                    {rupiah(apbs.belanja)}
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-2xl bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md border border-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Penerimaan
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 shrink-0">
                      <i className="bx bx-trending-up text-lg" />
                    </div>
                  </div>
                  <p className="mt-3 text-right text-base font-extrabold text-slate-800 sm:text-lg lg:text-xl break-words">
                    {rupiah(apbs.penerimaan)}
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-2xl bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md border border-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Pengeluaran
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-600 shrink-0">
                      <i className="bx bx-trending-down text-lg" />
                    </div>
                  </div>
                  <p className="mt-3 text-right text-base font-extrabold text-slate-800 sm:text-lg lg:text-xl break-words">
                    {rupiah(apbs.pengeluaran)}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-col items-center justify-center rounded-2xl bg-white p-4 text-center shadow-sm border border-slate-100">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Surplus / Defisit
                </span>
                <p className={`mt-1 text-lg font-black ${defisit ? "text-rose-600" : "text-emerald-600"} sm:text-xl lg:text-2xl break-words`}>
                  {defisit && "-"}{rupiah(Math.abs(apbs.surplus_defisit))}
                </p>
              </div>
            </div>

            <div data-aos="zoom-in" className="mt-6 w-full sm:w-auto">
              <Link
                href={route('infografis.apbs')}
                className="inline-flex w-full items-center justify-center rounded-full border-2 border-primary bg-transparent px-8 py-3 text-center text-sm font-bold text-primary transition-all duration-300 hover:bg-primary hover:text-white hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 sm:w-auto"
              >
                Lihat Detail
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApbDesa;