import { Link,usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
const navigationInfografis = () => {
    const url = usePage().url;
    return (
        <div className="md:flex md:justify-between md:mb-5 xl:mb-10 md:items-center md:gap-6 xl:px-10 xl:gap-12 xl:w-[90%]">
            <div className="text-primary hidden md:block text-center md:w-[30%] md:mx-auto font-bold">
                <h1 className="text-xl sm:text-2xl lg:text-5xl">
                    Infografis Desa Bonne-Bonne
                </h1>
            </div>
            <div
                className="flex mt-4 md:gap-0 xl:w-1/2 md:mt-0 overflow-x-auto hide-scrollbar snap-x snap-mandatory
                   cursor-pointer p-1 md:w-[60%] shadow-[0px_5px_5px_rgba(0,0,0,0.3)] rounded-xl"
            >
                <Link href={route('infografis.penduduk')} className="flex-1 shrink-0">
                    <div className={`grid px-2 sm:px-3 snap-start border-b-[3px] ${url === '/infografis/penduduk' ? 'border-primary' : 'border-gray-200'} justify-items-center transition-colors`}>
                        <img src="/svg/Penduduk.svg" className="w-8 mx-auto h-8 sm:w-10 sm:h-10" />
                        <span className="text-black/60 font-bold text-center text-xs sm:text-sm md:text-base group-hover:text-white">
                            Penduduk
                        </span>
                    </div>
                </Link>
                <Link href={route('infografis.apbs')} className="flex-1 shrink-0">
                    <div className={`grid px-2 sm:px-3 snap-start border-b-[3px] ${url === '/infografis/apbs' ? 'border-primary' : 'border-gray-200'} justify-items-center transition-colors`}>
                        <img src="/svg/APBSdes.svg" className="w-8 mx-auto h-8 sm:w-10 sm:h-10" />
                        <span className="text-black/60 font-bold text-center text-xs sm:text-sm md:text-base group-hover:text-white">
                            ApbDes
                        </span>
                    </div>
                </Link>
                <div className="grid flex-1  shrink-0 px-2 sm:px-3 snap-start border-b-[3px] border-gray-200 justify-items-center transition-colors">
                    <img src="/svg/Stunting.svg" className="w-8 mx-auto h-8 sm:w-10 sm:h-10" />
                <span className="text-black/60 font-bold text-center text-xs sm:text-sm md:text-base group-hover:text-white">
                        Stunting
                    </span>
                </div>
                <Link href={route('infografis.bansos')} className="flex-1  shrink-0">
                    <div className={`grid px-2 sm:px-3 snap-start border-b-[3px] ${url === '/infografis/bansos' ? 'border-primary' : 'border-gray-200'} justify-items-center transition-colors`}>
                        <img src="/svg/Bansos.svg" className="w-8 mx-auto h-8 sm:w-10 sm:h-10" />
                        <span className="text-black/60 font-bold text-center text-xs sm:text-sm md:text-base group-hover:text-white">
                            Bansos
                        </span>
                    </div>
                </Link>
                <Link href={route('infografis.indeks.desa')} className="flex-1 shrink-0">
                    <div className={`grid px-2 sm:px-3 snap-start border-b-[3px] ${url.startsWith('/infografis/indeks-desa') ? 'border-primary' : 'border-gray-200'} justify-items-center transition-colors`}>
                        <img src="/svg/IndeksDesa.svg" className="w-8 mx-auto h-8 sm:w-10 sm:h-10" />
                        <span className="text-black/60 font-bold text-center text-xs sm:text-sm md:text-base whitespace-nowrap group-hover:text-white">
                            Indeks Desa
                        </span>
                    </div>
                </Link>
                <Link href={route('infografis.sdgs')} className="flex-1 shrink-0">
                    <div className={`grid px-2 sm:px-3 snap-start border-b-[3px] ${url === '/infografis/sdgs' ? 'border-primary' : 'border-gray-200'} justify-items-center transition-colors`}>
                        <img src="/svg/SDGs.svg" className="w-8 mx-auto h-8 sm:w-10 sm:h-10" />
                        <span className="text-black/60 font-bold text-center text-xs sm:text-sm md:text-base group-hover:text-white">
                            SDGs
                        </span>
                    </div>
                </Link>
            </div>
        </div>
    )
}

export default navigationInfografis;