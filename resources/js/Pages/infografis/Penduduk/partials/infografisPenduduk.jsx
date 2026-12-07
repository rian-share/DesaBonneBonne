const InfografiPenduduk = () => {
    return (
        <div className="relative hidden md:block mt-6 w-full overflow-hidden bg-slate-50 rounded-2xl shadow-sm border border-slate-100">
            {/* Latar Belakang Motif 1: Pola Titik (Dot Pattern) */}
            <div 
                className="absolute inset-0 z-0 opacity-[0.04]" 
                style={{ 
                    backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', 
                    backgroundSize: '24px 24px' 
                }}
            ></div>
            
            {/* Latar Belakang Motif 2: Efek Blur Gradasi (Blobs) */}
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-40 z-0 animate-pulse"></div>
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-40 z-0 animate-pulse"></div>

            {/* Konten Utama */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-8 p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16">
                
                {/* Bagian Teks */}
                <div className="flex flex-col text-primary gap-3 sm:gap-4 order-2 md:order-1 text-center md:text-left">
                    <h1 className="font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl 2xl:text-6xl tracking-tight">
                        Demografi Penduduk
                    </h1>
                    <h3 className="text-sm sm:text-base md:text-lg lg:text-xl 2xl:text-2xl text-gray-700 leading-relaxed font-medium">
                        Memberikan informasi lengkap mengenai karakteristik demografi penduduk
                        Desa Bonne-bonne. Mulai dari jumlah penduduk, usia, jenis kelamin,
                        dusun, pekerjaan, agama, dan aspek penting lainnya yang
                        menggambarkan komposisi populasi secara rinci.
                    </h3>
                </div>

                {/* Bagian Gambar */}
                <div className="order-1 md:order-2 flex justify-center items-center">
                    <img
                        src="/img/Infografis.webp"
                        alt="Demografi penduduk"
                        className="w-full h-auto max-w-[250px] sm:max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300 ease-in-out"
                    />
                </div>
            </div>
        </div>
    )
}

export default InfografiPenduduk;