export const KATEGORI_PENGADUAN = [
    { value: 'Infrastruktur & Jalan', label: 'Infrastruktur & Jalan', butuhLokasi: true },
    { value: 'Kebersihan & Lingkungan', label: 'Kebersihan & Lingkungan', butuhLokasi: true },
    { value: 'Keamanan & Ketertiban', label: 'Keamanan & Ketertiban', butuhLokasi: true },
    { value: 'Fasilitas Umum & Sosial', label: 'Fasilitas Umum & Sosial', butuhLokasi: true },
    { value: 'Pelayanan Administrasi', label: 'Pelayanan Administrasi', butuhLokasi: false },
    { value: 'Bantuan Sosial', label: 'Bantuan Sosial (Bansos)', butuhLokasi: false },
    { value: 'Keuangan & Transparansi Desa', label: 'Keuangan & Transparansi Desa', butuhLokasi: false },
    { value: 'Saran, Kritik & Lainnya', label: 'Saran, Kritik & Lainnya', butuhLokasi: false },
];

export const STATUS_PENGADUAN = [
    { value: 'Menunggu', label: 'Menunggu', badge: 'bg-amber-100 text-amber-700' },
    { value: 'Diproses', label: 'Diproses', badge: 'bg-sky-100 text-sky-700' },
    { value: 'Selesai', label: 'Selesai', badge: 'bg-emerald-100 text-emerald-700' },
    { value: 'Ditolak', label: 'Ditolak', badge: 'bg-red-100 text-red-700' },
];

// status notifikasi email per pengaduan, diturunkan dari kolom email_* di tabel pengaduan
export const statusEmailPengaduan = item => {
    if (!item.email) return 'tanpa_email';
    if (item.email_error) return 'gagal';
    if (item.email_sent_at && item.email_status_terkirim === item.status) return 'terkirim';
    if (!item.responded_at) return null; // belum pernah ditanggapi, belum ada yang perlu diberitahukan
    // shortcut: email via defer() biasanya selesai < 1 menit setelah tanggapan disimpan; tanpa kolom "sedang dikirim", rentang ini dianggap masih proses
    return Date.now() - new Date(item.responded_at).getTime() < 60_000 ? 'mengirim' : 'belum';
};
