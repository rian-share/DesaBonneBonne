import {
    Warehouse,
    CalendarClock,
    MapPin,
    House,
    Map as MapIcon,
    Building,
    Landmark,
    CalendarDays,
    MessageSquareText,
    Users,
    HeartHandshake,
    IdCard,
    Wallet,
    MapPinHouse,
    GraduationCap
} from 'lucide-react';

export const FORM_SCHEMA_FIELDS = {
    nama_usaha: Warehouse,
    mulai_usaha: CalendarClock,
    alamat_usaha: MapPin,
    pindah_desa: House,
    pindah_kecamatan: MapIcon,
    pindah_kabupaten: Building,
    pindah_provinsi: Landmark,
    tanggal_pindah: CalendarDays,
    alasan_pindah: MessageSquareText,
    pengikut: Users,
    hubungan_keluarga: HeartHandshake,
    nik: IdCard,
    nik_ayah: IdCard,
    penghasilan_ayah: Wallet,
    nik_ibu: IdCard,
    penghasilan_ibu: Wallet,
    dusun_domisili: MapPinHouse,
    pendidikan_terakhir:GraduationCap
};
export const PENDIDIKAN = [
    {value:'Tamat SD', label:'Tamat Sekolah Dasar.'},
    {value: 'SLTP', label:'Sekolah Lanjutan Tingkat Pertama.'},
    {value: 'SLTA', label:'Sekolah Lanjutan Tingkat Atas.'},
    {value: 'Akademi/Universitas', label: 'Perguruan Tinggi (Diploma / Sarjana).'},
    {value: 'Belum/Tidak Sekolah', label: 'Tidak / Belum Sekolah.'},
    {value: 'Tidak Tamat', label: 'Belum Tamat SD / Sederajat.' },
];

export const HUBUNGAN_PEMOHON_OPTIONS = [
    { value: 'Diri_Sendiri', label: 'Diri Sendiri', desc: 'Diajukan langsung oleh yang bersangkutan' },
    { value: 'Anak', label: 'Anak', desc: 'Diwakilkan oleh anak kandung/angkat' },
    { value: 'Orang_Tua', label: 'Orang Tua', desc: 'Diwakilkan oleh ayah/ibu kandung' },
    { value: 'Pasangan', label: 'Pasangan', desc: 'Diwakilkan oleh suami/istri sah' },
    { value: 'Anggota_Keluarga', label: 'Anggota Keluarga', desc: 'Diwakilkan anggota dalam satu KK' },
    { value: 'Kuasa', label: 'Kuasa', desc: 'Diwakilkan dengan surat kuasa resmi' },
];
export const DUSUN_DOMISILI = [
    { value: 'Bonne-Bonne', label: 'Dusun Bonne-Bonne', desc: 'Desa Bonne-Bonne, Kec. Mapilli' },
    { value: 'Massanra',    label: 'Dusun Massanra',    desc: 'Desa Bonne-Bonne, Kec. Mapilli' },
    { value: 'Pullipe',     label: 'Dusun Pullipe',     desc: 'Desa Bonne-Bonne, Kec. Mapilli' },
    { value: 'Lampa',       label: 'Dusun Lampa',       desc: 'Desa Bonne-Bonne, Kec. Mapilli' },
];

export const METODE_PENGAMBILAN_OPTIONS = [
    { value: 'Softfile_Email', label: 'Softfile via Email', desc: 'Surat PDF bertanda tangan dikirim ke email' },
    { value: 'Cetak_Di_Kantor', label: 'Cetak di Kantor Desa', desc: 'Ambil fisik surat langsung di loket pelayanan' },
];

export const STATUS_CONFIG = {
    Pending: {
        label: 'Menunggu Verifikasi',
        shortLabel: 'Pending',
        step: 1,
        badgeClass: 'bg-primary/10 text-primary border-primary/25',
        dotClass: 'bg-primary',
        desc: 'Berkas baru masuk, menunggu pengecekan Kasi Pelayanan.',
    },
    Diverifikasi_Pelayanan: {
        label: 'Menunggu Paraf Sekdes',
        shortLabel: 'Diverifikasi Pelayanan',
        step: 2,
        badgeClass: 'bg-primary/15 text-primary border-primary/40',
        dotClass: 'bg-primary animate-pulse',
        desc: 'Terverifikasi pelayanan. Menunggu paraf Sekretaris Desa via WA atau ambil alih.',
    },
    Diparaf: {
        label: 'Diparaf (Siap TTD)',
        shortLabel: 'Diparaf',
        step: 3,
        badgeClass: 'bg-primary/20 text-primary border-primary/50',
        dotClass: 'bg-primary',
        desc: 'Sudah diparaf, menunggu pengesahan & tanda tangan pimpinan.',
    },
    Disetujui: {
        label: 'Disetujui & Terbit',
        shortLabel: 'Disetujui',
        step: 4,
        badgeClass: 'bg-primary text-bg border-primary',
        dotClass: 'bg-bg',
        desc: 'Surat telah disahkan dan siap dikirim/dicetak untuk warga.',
    },
    Ditolak: {
        label: 'Pengajuan Ditolak',
        shortLabel: 'Ditolak',
        step: 0,
        badgeClass: 'bg-rose-500/10 text-rose-700 border-rose-500/25',
        dotClass: 'bg-rose-500',
        desc: 'Permohonan ditolak karena berkas/data tidak memenuhi syarat.',
    },
};
export const JENIS_PENGESAHAN_OPTIONS = [
    { value: 'Langsung', label: 'Langsung (Kepala Desa)' },
    { value: 'Atas_Nama', label: 'Atas Nama (a.n.)' },
    { value: 'Plt', label: 'Pelaksana Tugas (Plt.)' },
    { value: 'Plh', label: 'Pelaksana Harian (Plh.)' },
];

export const OPSI_PENGESAHAN = [
    {
        value: 'Atas_Nama',
        label: 'Atas Nama (a.n.)',
        desc: 'Didelegasikan kepada Sekdes / Perangkat Desa',
    },
    {
        value: 'Plt',
        label: 'Plt.',
        desc: 'Pelaksana Tugas Kepala Desa',
    },
    {
        value: 'Plh',
        label: 'Plh.',
        desc: 'Pelaksana Harian Kepala Desa',
    },
];

export const TEMPLATE_ALASAN = [
    'Kepala Desa sedang melaksanakan dinas luar',
    'Kepala Desa berhalangan hadir sementara',
    'Pelimpahan kewenangan pelayanan administrasi desa',
];
