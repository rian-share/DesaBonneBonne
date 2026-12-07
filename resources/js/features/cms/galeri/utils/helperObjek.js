import {
  CalendarDays,
  Building2,
  Hammer,
  HeartPulse,
  Sparkles,
  Landmark,
  HandHeart,
} from 'lucide-react';

export const isTautan = (path) => /^https?:\/\//.test(path ?? '');
// ambil ID video YouTube dari bentuk watch?v=, youtu.be/, embed/, shorts/
export const youtubeId = (url) => url?.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/)?.[1];

export const KATEGORI_OPTIONS = [
  {
    value: 'Kegiatan',
    label: 'Kegiatan',
    desc: 'Dokumentasi acara, rapat warga, gotong royong, dan agenda rutin desa.',
    icon: CalendarDays,
  },
  {
    value: 'Profil',
    label: 'Profil',
    desc: 'Informasi umum, sejarah singkat, visi misi, dan gambaran wilayah desa.',
    icon: Building2,
  },
  {
    value: 'Pembangunan',
    label: 'Pembangunan',
    desc: 'Proyek infrastruktur, perbaikan fasilitas umum, dan perkembangan fisik desa.',
    icon: Hammer,
  },
  {
    value: 'Kesehatan',
    label: 'Kesehatan',
    desc: 'Layanan posyandu, penyuluhan kesehatan, sanitasi, dan program hidup sehat.',
    icon: HeartPulse,
  },
  {
    value: 'Budaya',
    label: 'Budaya',
    desc: 'Tradisi lokal, kesenian daerah, adat istiadat, dan pelestarian warisan budaya.',
    icon: Sparkles,
  },
  {
    value: 'Pemerintahan',
    label: 'Pemerintahan',
    desc: 'Kebijakan desa, administrasi, pengumuman resmi, dan struktur perangkat desa.',
    icon: Landmark,
  },
  {
    value: 'Bansos',
    label: 'Bansos',
    desc: 'Informasi bantuan sosial, penyaluran bantuan, dan program dukungan warga.',
    icon: HandHeart,
  },
];