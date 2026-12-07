import { useState, useMemo, useDeferredValue } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
    CheckCircle2,
    ChevronDown,
    Clock,
    Filter,
    Inbox,
    Loader,
    MessageSquareWarning,
    Search,
    Sparkles,
    Tag,
    X,
    XCircle,
} from 'lucide-react';
import AdminLayout from '../../../Layouts/adminLayout';
import TemplateForm from '../../../components/templateForm';
import IsDeleteConfirm from '../../../components/isDeleteConfirms';
import SelectedropDown from '../../../components/selectedDropDown';
import CardPengaduan from '../../../features/pengaduan/components/cardPengaduan';
import DetailPengaduan from '../../../features/pengaduan/components/detailPengaduan';
import TanggapiPengaduan from '../../../features/pengaduan/components/tanggapiPengaduan';
import SkeletonManagementPengaduan from '../../../features/pengaduan/components/skeletonManagementPengaduan';
import { KATEGORI_PENGADUAN } from '../../../features/pengaduan/utils/objek_helper_pengaduan';
import { Deferred } from '@inertiajs/react';

const KATEGORI_FILTER = [{ value: 'All', label: 'Semua Kategori' }, ...KATEGORI_PENGADUAN];

export default function ManagementPengaduan(props) {
    return (
        <Deferred data={['data_pengaduan']} fallback={<SkeletonManagementPengaduan />}>
            <KontenPengaduan data_pengaduan={props.data_pengaduan ?? []} />
        </Deferred>
    );
}

// dipisah dari halaman agar hook di dalamnya baru berjalan setelah data deferred tiba
function KontenPengaduan({ data_pengaduan }) {
    const [selectedStatus, setSelectedStatus] = useState('Menunggu');
    const [selectedKategori, setSelectedKategori] = useState('All');
    const [showKategori, setShowKategori] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const query = useDeferredValue(searchQuery).trim().toLowerCase();
    const [activeItemId, setActiveItemId] = useState(null);
    const [modalAction, setModalAction] = useState(null);
    const [deleteItem, setDeleteItem] = useState(null);

    const hitung = status => data_pengaduan.filter(p => p.status === status).length;
    const statusTiles = [
        { key: 'All', label: 'Total Masuk', value: data_pengaduan.length, hint: 'Seluruh pengaduan', Icon: Inbox },
        { key: 'Menunggu', label: 'Menunggu', value: hitung('Menunggu'), hint: 'Belum ditanggapi', Icon: Clock, accent: true },
        { key: 'Diproses', label: 'Diproses', value: hitung('Diproses'), hint: 'Sedang ditindaklanjuti', Icon: Loader },
        { key: 'Selesai', label: 'Selesai', value: hitung('Selesai'), hint: 'Sudah tuntas', Icon: CheckCircle2 },
        { key: 'Ditolak', label: 'Ditolak', value: hitung('Ditolak'), hint: 'Tidak dapat diproses', Icon: XCircle, danger: true },
    ];

    const dataPengaduan = useMemo(() => data_pengaduan.filter(p =>
        (selectedStatus === 'All' || p.status === selectedStatus)
        && (selectedKategori === 'All' || p.kategori === selectedKategori)
        && (!query || [p.nomor_tiket, p.judul, p.nama_pelapor, p.lokasi].some(v => v?.toLowerCase().includes(query)))
    ), [data_pengaduan, selectedStatus, selectedKategori, query]);

    const inspectedItem = dataPengaduan.find(p => p.id === activeItemId) ?? dataPengaduan[0] ?? null;

    return (
        <div className="min-h-screen bg-bg text-stone-800 space-y-5" onClick={_ => setShowKategori(false)}>
            <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 lg:col-span-5 relative z-20 bg-primary text-bg rounded-3xl p-6 flex flex-col justify-between shadow-sm shadow-stone-900/10">
                    <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none" aria-hidden="true">
                        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-bg/10" />
                        <div className="absolute -bottom-20 -left-10 w-40 h-40 rounded-full bg-bg/5" />
                    </div>

                    <div className="space-y-2.5 relative">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg/15 ring-1 ring-bg/20 text-bg text-[11px] font-bold tracking-wide">
                            <MessageSquareWarning className="w-3.5 h-3.5" />
                            <span>Layanan Pengaduan Warga</span>
                        </div>
                        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
                            Tindak Lanjut Pengaduan Masyarakat
                        </h1>
                        <p className="text-xs text-bg/80 leading-relaxed max-w-md">
                            Tinjau laporan warga, perbarui status penanganan, dan berikan tanggapan resmi dari pemerintah desa.
                        </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-bg/15 grid grid-cols-1 sm:grid-cols-12 gap-2.5 relative">
                        <div className="sm:col-span-7 relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Cari No. Tiket, Judul, Pelapor..."
                                aria-label="Cari pengaduan"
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
                                setShowKategori(!showKategori);
                            }}
                        >
                            <div className="relative">
                                <Filter className="w-3.5 h-3.5 text-bg/80 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                    readOnly
                                    aria-label="Filter kategori pengaduan"
                                    aria-expanded={showKategori}
                                    value={KATEGORI_FILTER.find(k => k.value === selectedKategori)?.label}
                                    className={`w-full pl-8 pr-8 py-2.5 bg-bg/15 hover:bg-bg/20 text-bg border rounded-xl text-xs font-bold focus:outline-none cursor-pointer truncate transition ${showKategori ? 'border-bg/50' : 'border-bg/20'}`}
                                />
                                <ChevronDown className={`w-3.5 h-3.5 text-bg/80 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-transform ${showKategori ? 'rotate-180' : ''}`} />
                            </div>
                            <SelectedropDown
                                OPTIONS={KATEGORI_FILTER}
                                setValue={setSelectedKategori}
                                value={selectedKategori}
                                showDropDown={showKategori}
                                Icon={Tag}
                            />
                        </div>
                    </div>
                </div>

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
                <div className="col-span-12 xl:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1">
                        <p className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-2">
                            Daftar Pengaduan
                            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-extrabold tabular-nums">
                                {dataPengaduan.length}
                            </span>
                        </p>
                        <span className="text-[11px] text-stone-400">Klik kartu untuk melihat detail &amp; menanggapi</span>
                    </div>

                    {dataPengaduan.length === 0 ? (
                        <div className="p-10 bg-white/80 border border-dashed border-stone-300/80 rounded-3xl text-center space-y-2">
                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                                <Inbox className="w-7 h-7 text-primary" />
                            </div>
                            <h3 className="text-sm font-bold text-stone-700">Tidak ada pengaduan ditemukan</h3>
                            <p className="text-xs text-stone-400 max-w-sm mx-auto leading-relaxed">
                                Ubah filter status, kategori, atau kata kunci pencarian untuk menampilkan pengaduan lainnya.
                            </p>
                        </div>
                    ) : (
                        <CardPengaduan
                            data_pengaduan={dataPengaduan}
                            inspectedItem={inspectedItem}
                            setActiveItemId={setActiveItemId}
                        />
                    )}
                </div>

                <div className="col-span-12 xl:col-span-5 xl:sticky xl:top-6 space-y-4">
                    {!inspectedItem ? (
                        <div className="p-8 bg-white/80 border border-dashed border-stone-300/80 rounded-3xl text-center space-y-3">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                                <Sparkles className="w-6 h-6 text-primary" />
                            </div>
                            <p className="text-xs font-bold text-stone-600 max-w-xs mx-auto leading-relaxed">
                                Pilih salah satu kartu pengaduan untuk melihat detail laporan warga.
                            </p>
                        </div>
                    ) : (
                        <DetailPengaduan
                            inspectedItem={inspectedItem}
                            setModalAction={setModalAction}
                            setDeleteItem={setDeleteItem}
                        />
                    )}
                </div>
            </div>

            <AnimatePresence>
                {modalAction && (
                    <TemplateForm
                        key="modal-tanggapi-pengaduan"
                        setIsOpenForm={setModalAction}
                        title={modalAction.title}
                        body={modalAction.body}
                        value={modalAction}
                        Components={TanggapiPengaduan}
                    />
                )}
                {deleteItem && (
                    <IsDeleteConfirm
                        key="hapus-pengaduan"
                        setIsOpenConfirm={setDeleteItem}
                        title="Hapus Pengaduan?"
                        description="Pengaduan beserta bukti fotonya akan dihapus permanen dan tidak dapat dipulihkan."
                        itemName={`${deleteItem.nomor_tiket} · ${deleteItem.judul}`}
                        itemId={deleteItem.id}
                        url="admin.delete.pengaduan"
                        dataComponent={['data_pengaduan']}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
ManagementPengaduan.layout = child => <AdminLayout children={child} />
