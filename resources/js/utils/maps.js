import {
  Baby, HeartPulse, Store, Compass, Building2,
  LandPlot, Utensils, Trees, HelpCircle, BadgeCheck, UserCog
} from 'lucide-react';
import L, { marker } from 'leaflet';
export const iconMarker = [
  { 
    id: 'baby', 
    label: 'Posyandu / Balita', 
    icon: Baby, 
    color: 'text-pink-600', 
    bgColor: 'bg-pink-100' 
  }, 
  { 
    id: 'heart-pulse', 
    label: 'Kesehatan / Klinik', 
    icon: HeartPulse, 
    color: 'text-rose-600', 
    bgColor: 'bg-rose-100' 
  }, 
  { 
    id: 'store', 
    label: 'UMKM / Warung', 
    icon: Store, 
    color: 'text-amber-600', 
    bgColor: 'bg-amber-100' 
  }, 
  { 
    id: 'compass', 
    label: 'Wisata / Rekreasi', 
    icon: Compass, 
    color: 'text-sky-500', 
    bgColor: 'bg-sky-100' 
  },{
    id: 'building', 
    label: 'Fasilitas Umum', 
    icon: Building2, 
    color: 'text-slate-600', 
    bgColor: 'bg-slate-200' 
  }, 
  { 
    id: 'land-plot', 
    label: 'Aset / Lahan Desa', 
    icon: LandPlot, 
    color: 'text-orange-700', 
    bgColor: 'bg-orange-100' 
  }, 
  { 
    id: 'utensils', 
    label: 'Kuliner / Rumah Makan', 
    icon: Utensils, 
    color: 'text-orange-500', 
    bgColor: 'bg-orange-50' 
  }, 
  { 
    id: 'trees', 
    label: 'Taman / Hutan Desa', 
    icon: Trees, 
    color: 'text-emerald-600', 
    bgColor: 'bg-emerald-100' 
  }, 
  { 
    id: 'help-circle', 
    label: 'Lain-lain / Umum', 
    icon: HelpCircle, 
    color: 'text-gray-500', 
    bgColor: 'bg-gray-100' 
  },
  { 
    id: 'badgecheck', 
    label: 'Aparat Desa', 
    icon: BadgeCheck, 
    color: 'text-blue-600', 
    bgColor: 'bg-blue-100' 
  }, 
  { 
    id: 'userCog', 
    label: 'Kepala Dusun', 
    icon: UserCog, 
    color: 'text-indigo-600', 
    bgColor: 'bg-indigo-100' 
  }, 
];

export const Daftar_kategori = [
  { value: 'posyandu', label: 'Posyandu / Layanan Balita', defaultIcon: 'baby' },
  { value: 'wisata', label: 'Destinasi Wisata', defaultIcon: 'compass' },
  { value: 'umkm', label: 'UMKM & Usaha Warga', defaultIcon: 'store' },
  { value: 'aset_desa', label: 'Aset & Lahan Desa', defaultIcon: 'land-plot' },
  { value: 'fasilitas_umum', label: 'Fasilitas Umum', defaultIcon: 'building' },
  { value: 'lainnya', label: 'Lain-lain / Umum', defaultIcon: 'help-circle' },
  { value: 'aparat_desa', label: 'Aparat Desa', defaultIcon: 'badgecheck' },
  { value: 'kepala_dusun', label: 'Kepala Dusun', defaultIcon: 'userCog' },
];

export const addToMarker = (map, icon, latitude, longitude, popUpMarker) => {
  const markerIcon = L.divIcon({
    html: icon,
    className: '!bg-transparent !border-none',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });

  L.marker([latitude, longitude], {
    icon:markerIcon,
  }).bindPopup(popUpMarker,{
    offset: [0, -28], 
    closeButton: true,
  }).addTo(map);
}