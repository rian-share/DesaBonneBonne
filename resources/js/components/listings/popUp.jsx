import React from 'react';
import { Popup, useMap } from 'react-leaflet';
import {
    MapPin,
    Phone,
    Clock,
    Tag,
    Navigation,
    Sparkles,
    X
} from 'lucide-react';

const PopupListing = ({ listing }) => {
    const map = useMap();
    const photoUrl = listing.foto_json?.foto
        ? `/storage/${listing.foto_json.foto}`
        : '/images/placeholder-listing.jpg';

    const whatsappUrl = listing.kontak_pemilik
        ? `https://wa.me/${listing.kontak_pemilik.replace(/[^0-9]/g, '')}`
        : null;

    const googleMapsUrl = listing.latitude && listing.longitude
        ? `https://www.google.com/maps/search/?api=1&query=${listing.latitude},${listing.longitude}`
        : null;

    return (
        <Popup className="clean-popup" closeButton={false}>
            <div className="w-[300px] relative overflow-hidden bg-bg rounded-2xl shadow-xl font-sans text-slate-800 border border-slate-100">
                <button
                    onClick={() => map.closePopup()}
                    className="absolute z-10 top-3 right-3 p-1.5 bg-white/90 backdrop-blur-sm text-slate-500 hover:text-rose-500 hover:bg-white rounded-full shadow-sm transition-all duration-200"
                >
                    <X className="w-4 h-4" />
                </button>
                <div className="group relative h-36 w-full bg-slate-900 overflow-hidden">
                    <img
                        src={photoUrl}
                        alt={listing.nama_listing}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1572949645841-094f3a9c4c94?auto=format&fit=crop&w=600&q=80';
                        }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-self-start">
                        {listing.kategori ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold tracking-wide bg-slate-950/60 backdrop-blur-md text-white rounded-full border border-white/20 uppercase">
                                <Sparkles className="w-3 h-3 text-amber-400" />
                                {listing.kategori.nama_kategori}
                            </span>
                        ) : <div />}

                        {listing.status_aktif ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-semibold bg-emerald-500/90 text-white rounded-full backdrop-blur-md shadow-sm">
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
                                </span>
                                Buka
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-semibold bg-rose-500/90 text-white rounded-full backdrop-blur-md shadow-sm">
                                <span className="h-1.5 w-1.5 rounded-full bg-white opacity-80" />
                                Tutup
                            </span>
                        )}
                    </div>

                    <div className="absolute bottom-2.5 left-3 right-3">
                        <h3 className="text-sm font-bold text-white leading-snug drop-shadow-md line-clamp-1">
                            {listing.nama_listing}
                        </h3>
                    </div>
                </div>

                <div className="p-3.5 text-xs">
                    <div className="flex rounded-md px-2 w-fit items-center gap-1 text-slate-600">
                        <MapPin className="w-3 h-3 text-rose-500" />
                        <p className="line-clamp-2 text-[11px] font-medium">
                            {listing.alamat_lengkap}
                        </p>
                    </div>

                    {(listing.jam_operasional || listing.rentang_harga) && (
                        <div className={`flex ${listing.jam_operasional && listing.rentang_harga ? 'justify-center' : ''} items-center gap-2 text-[11px]`}>
                            {listing.rentang_harga && (
                                <div className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 font-bold px-2 py-0.5 rounded-md border border-emerald-100 shrink-0">
                                    <Tag className="w-3 h-3 text-emerald-600" />
                                    <span>{listing.rentang_harga}</span>
                                </div>
                            )}

                            {listing.jam_operasional && (
                                <div className="inline-flex items-center gap-1 p-2 text-black shadow-inner  rounded-md border border-slate-100 truncate">
                                    <Clock className="w-3 h-3 text-amber-500 shrink-0" />
                                    <span className="truncate">{listing.jam_operasional}</span>
                                </div>

                            )}
                        </div>
                    )}

                    {listing.deskripsi && (
                        <p className="text-slate-500 text-xs line-clamp-3  border-t border-slate-100">
                            {listing.deskripsi}
                        </p>
                    )}

                    <div className="flex items-center gap-2">
                        {googleMapsUrl && (
                            <a
                                href={googleMapsUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex-1 h-9 bg-primary/70 hover:bg-primary !text-bg rounded-xl font-semibold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 border border-blue-200/60 active:scale-95 shadow-sm"
                            >
                                <Navigation className="w-3.5 h-3.5 fill-current" />
                                <span>Rute</span>
                            </a>
                        )}

                        {whatsappUrl && (
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex-1 h-9 bg-emerald-600 hover:bg-emerald-700 !text-white rounded-xl font-semibold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 active:scale-95 shadow-md shadow-emerald-600/20"
                            >
                                <Phone className="w-3.5 h-3.5" />
                                <span>WhatsApp</span>
                            </a>
                        )}
                    </div>

                </div>
            </div>
        </Popup>
    );
};

export default PopupListing;