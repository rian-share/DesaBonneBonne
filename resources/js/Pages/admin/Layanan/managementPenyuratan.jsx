import { useState, useMemo, useDeferredValue } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AdminLayout from '../../../Layouts/adminLayout';
import SkeletonManagementPenyuratan from '../../../features/penyuratan/components/skeletonManagementPenyuratan';
import { Deferred } from '@inertiajs/react';
import CardPengajuanSurat from '../../../features/penyuratan/components/cardPengajuanSurat';
import ItemSelected from '../../../features/penyuratan/components/itemSelected';
import {
    FileText,
    Search,
    CheckCircle2,
    Clock,
    PenTool,
    XCircle,
    MessageCircle,
    Sparkles,
    X,
    Building2,
    Filter,
    ScrollText,
    Check,
    ChevronDown
} from 'lucide-react';
import TolakSurat from '../../../features/penyuratan/components/tolak_surat';
import TemplateForm from '../../../components/templateForm';
import PreviewGambar from '../../../features/penyuratan/components/previewGambar';
import VerifikasiSurat from '../../../features/penyuratan/components/verifikasi_surat';
import PreviewDokumenParaf from '../../../features/penyuratan/components/previewDocumentParaf';
import TtdPerwakilan from '../../../features/penyuratan/components/ttdPerwakilan';
import { useCountPengajuan } from '../../../features/penyuratan/hooks/helperHooksPenyuratan';
import { useFilterJenisSurat } from '../../../features/penyuratan/hooks/helperHooksPenyuratan';
import { useFilterPengajuan } from '../../../features/penyuratan/hooks/helperHooksPenyuratan';
import { usePage } from '@inertiajs/react';
import { useScrollToItemAkses } from '../../../features/penyuratan/hooks/helperHooksPenyuratan';
const hitungDurasiTunggu = (dateString) => {
    if (!dateString) return null;
    const diffMs = Date.now() - new Date(dateString).getTime();
    if (Number.isNaN(diffMs) || diffMs < 0) return 'Baru saja';
    const totalMenit = Math.floor(diffMs / 60000);
    if (totalMenit < 60) return `${totalMenit} menit lalu`;
    const totalJam = Math.floor(totalMenit / 60);
    if (totalJam < 24) return `${totalJam} jam ${totalMenit % 60} mnt`;
    const totalHari = Math.floor(totalJam / 24);
    return `${totalHari} hari ${totalJam % 24} jam`;
};

const isMenungguTerlaluLama = (dateString, batasJam = 4) => {
    if (!dateString) return false;
    const diffJam = (Date.now() - new Date(dateString).getTime()) / (1000 * 60 * 60);
    return diffJam >= batasJam;
};

export default function ManagementPenyuratan({
    pengajuanList = [],
    data_pengajuan = [],
    jenis_surat = [],
    user,
    can
}) {
    const [selectedStatus, setSelectedStatus] = useState('Pending');
    const [selectedJenisId, setSelectedJenisId] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const query = useDeferredValue(searchQuery)
    const datapengajuan = useFilterPengajuan(data_pengajuan, selectedStatus, selectedJenisId, query)
    const stats = useCountPengajuan(data_pengajuan);
    const js = useFilterJenisSurat(jenis_surat);
    const [activeItemId, setActiveItemId] = useState(pengajuanList[0]?.id ?? null);
    const [modalAction, setModalAction] = useState(null); // { type: 'verify' | 'takeover_paraf' | 'sign' | 'reject' | 'preview_doc', item, doc? }
    const [showKategoriSurat, setShowKategoriSurat] = useState(false)
    useScrollToItemAkses(setSelectedStatus,data_pengajuan, setActiveItemId);
    const inspectedItem = useMemo(() => {
        return (
            datapengajuan.find((i) => i.id === activeItemId) ||
            datapengajuan[0] ||
            null
        );
    }, [datapengajuan, activeItemId]);


    const statusTiles = [
        { key: 'All', label: 'Total Masuk', value: stats.totalPengajuan, hint: 'Seluruh permohonan', Icon: FileText },
        { key: 'Pending', label: 'Pending', value: stats.totalPending, hint: 'Perlu cek berkas', Icon: Clock },
        { key: 'Diverifikasi_Pelayanan', label: 'Antrean Paraf', value: stats.totalMintaDiparaf, hint: 'WA / Ambil Alih Paraf', Icon: MessageCircle, accent: true },
        { key: 'Diparaf', label: 'Diparaf', value: stats.totalParaf, hint: 'Siap tanda tangan', Icon: PenTool },
        { key: 'Disetujui', label: 'Disetujui', value: stats.totalDisetujui, hint: 'Surat sudah terbit', Icon: CheckCircle2 },
        { key: 'Ditolak', label: 'Ditolak', value: stats.totalDitolak, hint: 'Tidak memenuhi syarat', Icon: XCircle, danger: true },
    ];

    return (
        <Deferred
            data={['data_pengajuan']} fallback={<SkeletonManagementPenyuratan />}>
            <div className="min-h-screen bg-bg text-stone-800 space-y-5"
                onClick={_ => {
                    setShowKategoriSurat(false)
                }}
            >
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-12 lg:col-span-5 relative z-20 bg-primary text-bg rounded-3xl p-6 flex flex-col justify-between shadow-sm shadow-stone-900/10">
                        <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none" aria-hidden="true">
                            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-bg/10" />
                            <div className="absolute -bottom-20 -left-10 w-40 h-40 rounded-full bg-bg/5" />
                        </div>

                        <div className="space-y-2.5 relative">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg/15 ring-1 ring-bg/20 text-bg text-[11px] font-bold tracking-wide">
                                <Building2 className="w-3.5 h-3.5" />
                                <span>Meja Kerja Pelayanan Desa</span>
                            </div>
                            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
                                Verifikasi, Paraf &amp; Pengesahan Surat
                            </h1>
                            <p className="text-xs text-bg/80 leading-relaxed max-w-md">
                                Analisis kelengkapan berkas warga, pantau antrean paraf Sekretaris Desa via WhatsApp, atau ambil alih paraf jika mendesak.
                            </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-bg/15 grid grid-cols-1 sm:grid-cols-12 gap-2.5 relative">
                            <div className="sm:col-span-7 relative">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Cari No. Pengajuan, NIK, Nama..."
                                    aria-label="Cari pengajuan surat"
                                    className="w-full pl-9 pr-8 py-2.5 bg-bg text-stone-800 placeholder-stone-400 rounded-xl text-xs font-semibold ring-1 ring-transparent focus:outline-none focus:ring-bg/60 transition"
                                />
                                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        aria-label="Hapus pencarian"
                                        onClick={() => setSearchQuery('')}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-stone-400 hover:text-stone-600 hover:bg-stone-100 cursor-pointer"
                                    >
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>

                            <div
                                className="sm:col-span-5 relative"
                                onClick={e => {
                                    e.stopPropagation();
                                    setShowKategoriSurat(!showKategoriSurat);
                                }}>
                                <div className="relative">
                                    <Filter className="w-3.5 h-3.5 text-bg/80 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    <input
                                        readOnly
                                        aria-label="Filter jenis surat"
                                        aria-expanded={showKategoriSurat}
                                        value={selectedJenisId == 'All' ? 'All' : (jenis_surat.find(v => v.id === selectedJenisId)?.nama_surat ?? 'All')}
                                        className={`w-full pl-8 pr-8 py-2.5 bg-bg/15 hover:bg-bg/20 text-bg border rounded-xl text-xs font-bold focus:outline-none appearance-none cursor-pointer truncate transition ${showKategoriSurat ? 'border-bg/50' : 'border-bg/20'}`}
                                    />
                                    <ChevronDown className={`w-3.5 h-3.5 text-bg/80 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-transform ${showKategoriSurat ? 'rotate-180' : ''}`} />
                                </div>
                                <AnimatePresence>
                                    {showKategoriSurat && (
                                        <motion.div
                                            key="dropdownJenis"
                                            initial={{ opacity: 0, y: -8, scale: 0.98 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                            transition={{ duration: 0.15, ease: 'easeOut' }}
                                            className="absolute scrollbar-thin scrollbar-gutter-auto scroll-smooth right-0 top-full mt-1.5 z-30 w-full min-w-56 bg-white border border-stone-200/90 rounded-2xl shadow-xl shadow-stone-900/10 p-1.5 space-y-0.5 max-h-60 overflow-y-auto custom-scrollbar"
                                        >
                                            {js.map((item) => {
                                                const isSelected = selectedJenisId === item.id;
                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={e => {
                                                            setSelectedJenisId(item.id);
                                                        }}
                                                        className={`w-full p-2 rounded-xl transition flex items-center justify-between gap-3 cursor-pointer border ${isSelected
                                                            ? 'bg-primary/10 border-primary/20'
                                                            : 'border-transparent hover:bg-stone-50'
                                                            }`}
                                                    >
                                                        <div className="flex items-center gap-2.5 min-w-0">
                                                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isSelected ? 'bg-primary text-bg' : 'bg-stone-100 text-primary'}`}>
                                                                <ScrollText className="w-3.5 h-3.5" />
                                                            </div>
                                                            <p className="text-xs font-bold text-stone-800 truncate">
                                                                {item.label}
                                                            </p>
                                                        </div>

                                                        {isSelected && (
                                                            <Check className="w-4 h-4 text-primary shrink-0" />
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    {/* Bento Grid KPI & Filter Status (7 Kolom) */}
                    <div className="col-span-12 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                        {statusTiles.map(({ key, label, value, hint, Icon, accent, danger }) => {
                            const isActive = selectedStatus === key;
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    aria-pressed={isActive}
                                    onClick={() => setSelectedStatus(key)}
                                    className={`group p-4 rounded-3xl border text-left transition-all duration-200 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${isActive
                                        ? 'bg-primary text-bg border-primary shadow-md shadow-primary/20'
                                        : accent
                                            ? 'bg-primary/5 hover:bg-primary/10 border-primary/30 text-stone-800 hover:-translate-y-0.5'
                                            : 'bg-white/80 hover:bg-white border-stone-200/80 text-stone-800 hover:-translate-y-0.5 hover:shadow-sm'
                                        }`}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className={`text-[11px] font-bold uppercase tracking-wider truncate ${isActive ? 'text-bg/80' : accent ? 'text-primary' : 'text-stone-400'}`}>
                                            {label}
                                        </span>
                                        <span className={`p-1.5 rounded-xl shrink-0 transition ${isActive ? 'bg-bg/15' : danger ? 'bg-rose-50' : 'bg-primary/10'}`}>
                                            <Icon className={`w-4 h-4 ${isActive ? 'text-bg' : danger ? 'text-rose-500' : 'text-primary'}`} />
                                        </span>
                                    </div>
                                    <div className="mt-3">
                                        <p className="text-2xl sm:text-3xl font-black tracking-tight tabular-nums">{value}</p>
                                        <p className={`text-[11px] mt-0.5 truncate ${isActive ? 'text-bg/80' : accent ? 'text-primary/80 font-semibold' : 'text-stone-400'}`}>
                                            {hint}
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-5 items-start">
                    {/* KIRI (7 Kolom): Daftar Kartu Pengajuan (Bukan Tabel) */}
                    <div className="col-span-12 xl:col-span-7 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1">
                            <p className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-2">
                                Daftar Permohonan
                                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-extrabold tabular-nums">
                                    {datapengajuan.length}
                                </span>
                            </p>
                            <span className="text-[11px] text-stone-400">
                                Klik kartu untuk melihat detail berkas &amp; data isian
                            </span>
                        </div>

                        {datapengajuan.length === 0 ? (
                            <div className="p-10 bg-white/80 border border-dashed border-stone-300/80 rounded-3xl text-center space-y-2">
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                                    <FileText className="w-7 h-7 text-primary" />
                                </div>
                                <h3 className="text-sm font-bold text-stone-700">Tidak ada pengajuan surat ditemukan</h3>
                                <p className="text-xs text-stone-400 max-w-sm mx-auto leading-relaxed">
                                    Ubah filter status, jenis surat, atau kata kunci pencarian untuk menampilkan data pengajuan lainnya.
                                </p>
                            </div>
                        ) : (
                            <CardPengajuanSurat
                                data_pengajuan={datapengajuan}
                                inspectedItem={inspectedItem}
                                hitungDurasiTunggu={hitungDurasiTunggu}
                                isMenungguTerlaluLama={isMenungguTerlaluLama}
                                setActiveItemId={setActiveItemId}
                                setModalAction={setModalAction}
                                user={user}
                                can={can}
                            />
                        )}
                    </div>

                    {/* KANAN (5 Kolom): Sticky Bento Inspector & Analyzer Panel */}
                    <div className="col-span-12 xl:col-span-5 xl:sticky xl:top-6 space-y-4">
                        {!inspectedItem ? (
                            <div className="p-8 bg-white/80 border border-dashed border-stone-300/80 rounded-3xl text-center space-y-3">
                                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                                    <Sparkles className="w-6 h-6 text-primary" />
                                </div>
                                <p className="text-xs font-bold text-stone-600 max-w-xs mx-auto leading-relaxed">
                                    Pilih salah satu kartu pengajuan untuk meninjau berkas persyaratan dan detail isian warga.
                                </p>
                            </div>
                        ) : (
                            <ItemSelected
                                inspectedItem={inspectedItem}
                                setModalAction={setModalAction}
                            />
                        )}
                    </div>
                </div>

                <AnimatePresence>
                    {modalAction && (
                        // <motion.div
                        //     initial={{ opacity: 0 }}
                        //     animate={{ opacity: 1 }}
                        //     exit={{ opacity: 0 }}
                        //     onClick={() => setModalAction(null)}
                        //     className="fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-sm flex items-center justify-center p-4"
                        // >
                        //     <motion.div
                        //         initial={{ opacity: 0, scale: 0.95 }}
                        //         animate={{ opacity: 1, scale: 1 }}
                        //         exit={{ opacity: 0, scale: 0.95 }}
                        //         onClick={(e) => e.stopPropagation()}
                        //         className="w-full max-w-lg bg-bg rounded-3xl shadow-2xl border border-stone-200 overflow-hidden"
                        //     >
                        //         {/* Modal Header */}
                        //         <div className="px-6 py-4 bg-primary text-bg flex items-center justify-between">
                        //             <div>
                        //                 <h3 className="text-sm sm:text-base font-extrabold">
                        //                     {modalAction.type === 'verify' && 'Verifikasi Berkas Pelayanan'}
                        //                     {modalAction.type === 'takeover_paraf' && 'Ambil Alih Paraf Surat'}
                        //                     {modalAction.type === 'sign' && 'Pengesahan & Tanda Tangan Surat'}
                        //                     {modalAction.type === 'reject' && 'Tolak Permohonan Surat'}
                        //                     {modalAction.type === 'preview_doc' && (modalAction.doc?.label || 'Pratinjau Dokumen')}
                        //                 </h3>
                        //                 <p className="text-[11px] text-bg/80 font-mono">
                        //                     {modalAction.item?.nomor_pengajuan}
                        //                 </p>
                        //             </div>
                        //             <button
                        //                 type="button"
                        //                 onClick={() => setModalAction(null)}
                        //                 className="p-1.5 rounded-xl bg-bg/10 hover:bg-bg/20 text-bg cursor-pointer"
                        //             >
                        //                 <X className="w-4 h-4" />
                        //             </button>
                        //         </div>

                        //         {/* Modal Body: Preview Dokumen */}
                        //         {modalAction.type === 'preview_doc' ? (
                        //             <div className="p-6 space-y-4">
                        //                 <div className="rounded-2xl overflow-hidden border border-stone-200 bg-white max-h-[60vh] flex items-center justify-center">
                        //                     {modalAction.doc?.isPdf ? (
                        //                         <iframe
                        //                             src={modalAction.doc?.resolvedUrl}
                        //                             title={modalAction.doc?.label}
                        //                             className="w-full h-[55vh]"
                        //                         />
                        //                     ) : (
                        //                         <img
                        //                             src={modalAction.doc?.resolvedUrl}
                        //                             alt={modalAction.doc?.label}
                        //                             className="max-h-[55vh] w-auto object-contain"
                        //                         />
                        //                     )}
                        //                 </div>
                        //                 <div className="flex justify-end">
                        //                     <button
                        //                         type="button"
                        //                         onClick={() => setModalAction(null)}
                        //                         className="px-4 py-2 rounded-xl bg-primary text-bg text-xs font-bold cursor-pointer"
                        //                     >
                        //                         Tutup Pratinjau
                        //                     </button>
                        //                 </div>
                        //             </div>
                        //         ) : (
                        //             /* Modal Body: Form Konfirmasi Aksi */
                        //             <form onSubmit={handleConfirmModalAction} className="p-6 space-y-4">
                        //                

                        //                 {modalAction.type === 'takeover_paraf' && (
                        //                     <div className="space-y-3">
                        //                         <div className="p-3.5 rounded-2xl bg-primary/5 border border-primary/25 text-xs text-stone-700 leading-relaxed">
                        //                             Anda akan melakukan <span className="font-bold text-primary">Ambil Alih Paraf</span> atas nama Kasi Pelayanan karena Sekretaris Desa belum merespons tautan paraf WhatsApp.
                        //                         </div>
                        //                         <div className="space-y-1.5">
                        //                             <label className="block text-xs font-bold text-stone-600 uppercase">
                        //                                 Catatan Ambil Alih Paraf <span className="text-stone-400 font-normal">(Opsional)</span>
                        //                             </label>
                        //                             <textarea
                        //                                 rows={2}
                        //                                 value={alasanInput}
                        //                                 onChange={(e) => setAlasanInput(e.target.value)}
                        //                                 placeholder="Contoh: Sekdes sedang dinas luar, paraf diambil alih Kasi Pelayanan."
                        //                                 className="w-full p-3 rounded-xl bg-white border border-stone-200 text-xs font-semibold focus:outline-none focus:border-primary"
                        //                             />
                        //                         </div>
                        //                     </div>
                        //                 )}

                        //                 {modalAction.type === 'sign' && (
                        //                     <div className="space-y-3">
                        //                         <div className="space-y-1.5">
                        //                             <label className="block text-xs font-bold text-stone-600 uppercase">
                        //                                 Nomor Surat Resmi <span className="text-rose-500">*</span>
                        //                             </label>
                        //                             <input
                        //                                 type="text"
                        //                                 required
                        //                                 value={nomorSuratInput}
                        //                                 onChange={(e) => setNomorSuratInput(e.target.value)}
                        //                                 placeholder="Contoh: 470 / 124 / DS-SMJ / XI / 2026"
                        //                                 className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-xs font-semibold focus:outline-none focus:border-primary"
                        //                             />
                        //                         </div>

                        //                         <div className="space-y-1.5">
                        //                             <label className="block text-xs font-bold text-stone-600 uppercase">
                        //                                 Jenis Pengesahan
                        //                             </label>
                        //                             <select
                        //                                 value={jenisPengesahanInput}
                        //                                 onChange={(e) => setJenisPengesahanInput(e.target.value)}
                        //                                 className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-xs font-semibold focus:outline-none focus:border-primary"
                        //                             >
                        //                                 {JENIS_PENGESAHAN_OPTIONS.map((opt) => (
                        //                                     <option key={opt.value} value={opt.value}>
                        //                                         {opt.label}
                        //                                     </option>
                        //                                 ))}
                        //                             </select>
                        //                         </div>

                        //                         {jenisPengesahanInput !== 'Langsung' && (
                        //                             <div className="space-y-1.5">
                        //                                 <label className="block text-xs font-bold text-stone-600 uppercase">
                        //                                     Alasan Delegasi Pengesahan <span className="text-rose-500">*</span>
                        //                                 </label>
                        //                                 <input
                        //                                     type="text"
                        //                                     required
                        //                                     value={alasanInput}
                        //                                     onChange={(e) => setAlasanInput(e.target.value)}
                        //                                     placeholder="Contoh: Kepala Desa sedang mengikuti rapat koordinasi kecamatan"
                        //                                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-xs font-semibold focus:outline-none focus:border-primary"
                        //                                 />
                        //                             </div>
                        //                         )}
                        //                     </div>
                        //                 )}

                        //                 {modalAction.type === 'reject' && (
                        //                     <div className="space-y-1.5">
                        //                         <label className="block text-xs font-bold text-stone-600 uppercase">
                        //                             Alasan Penolakan <span className="text-rose-500">*</span>
                        //                         </label>
                        //                         <textarea
                        //                             rows={3}
                        //                             required
                        //                             value={alasanInput}
                        //                             onChange={(e) => setAlasanInput(e.target.value)}
                        //                             placeholder="Tuliskan alasan penolakan agar dapat diinformasikan kepada pemohon..."
                        //                             className="w-full p-3 rounded-xl bg-white border border-stone-200 text-xs font-semibold focus:outline-none focus:border-primary"
                        //                         />
                        //                     </div>
                        //                 )}

                        //                 <div className="pt-2 flex items-center justify-end gap-2">
                        //                     <button
                        //                         type="button"
                        //                         onClick={() => setModalAction(null)}
                        //                         className="px-4 py-2.5 rounded-xl bg-stone-200 hover:bg-stone-300/80 text-stone-700 text-xs font-bold cursor-pointer"
                        //                     >
                        //                         Batal
                        //                     </button>
                        //                     <button
                        //                         type="submit"
                        //                         disabled={processingAction}
                        //                         className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50 ${modalAction.type === 'reject'
                        //                                 ? 'bg-rose-600 text-white'
                        //                                 : 'bg-primary text-bg'
                        //                             }`}
                        //                     >
                        //                         <Check className="w-4 h-4" />
                        //                         <span>
                        //                             {processingAction
                        //                                 ? 'Memproses...'
                        //                                 : modalAction.type === 'verify'
                        //                                     ? 'Verifikasi & Kirim WA'
                        //                                     : modalAction.type === 'takeover_paraf'
                        //                                         ? 'Konfirmasi Ambil Alih Paraf'
                        //                                         : modalAction.type === 'sign'
                        //                                             ? 'Sahkan Surat'
                        //                                             : 'Tolak Pengajuan'}
                        //                         </span>
                        //                     </button>
                        //                 </div>
                        //             </form>
                        //         )}
                        //     </motion.div>
                        // </motion.div>
                        <TemplateForm
                            key={'modal-overlay'}
                            setIsOpenForm={setModalAction}
                            title={modalAction.title}
                            body={modalAction.body}
                            value={modalAction}
                            Components={
                                modalAction.type === 'preview_gambar' ? PreviewGambar
                                    :
                                    modalAction.type === 'verify' ? VerifikasiSurat
                                        :
                                        modalAction.type === 'preview_to_paraf' ? PreviewDokumenParaf
                                            :
                                            modalAction.type === 'paraf_delegasi' ? TtdPerwakilan
                                                :
                                                modalAction.type === 'reject' ? TolakSurat
                                                    :
                                                    ''
                            }

                        />
                    )}
                </AnimatePresence>
            </div>
        </Deferred>
    );
}
ManagementPenyuratan.layout = child => <AdminLayout children={child} />