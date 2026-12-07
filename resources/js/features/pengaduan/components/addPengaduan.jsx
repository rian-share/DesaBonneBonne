import { useState, useRef } from 'react';
import useAddPengaduan from '../hooks/useAddPengaduan';
import {
    ChevronDown,
    EyeOff,
    FileText,
    Heading,
    IdCard,
    Mail,
    MapPin,
    Phone,
    Send,
    Tag,
    Upload,
    User,
    X,
} from 'lucide-react';
import ErrorLabels from '../../../components/errorLabels';
import SelectedropDown from '../../../components/selectedDropDown';
import format from '../../../utils/format';
import { KATEGORI_PENGADUAN } from '../utils/objek_helper_pengaduan';
import LoadingSubmit from '../../../components/loadingSubmit';
import AlertSuccessPengaduan from './alertSuccessPengaduan';
const labelClass = 'block text-xs font-bold text-stone-500 uppercase tracking-wider';
const inputClass = 'w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition';
const iconClass = 'w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none';

const AddPengaduan = ({ setIsOpenForm }) => {
    const { data, setData, processing, errors, submit, berhasil } = useAddPengaduan(setIsOpenForm);
    const [showDropdown, setShowDropdown] = useState(false);
    const [preview, setPreview] = useState(null);
    const butuhLokasi = KATEGORI_PENGADUAN.find(k => k.value === data.kategori)?.butuhLokasi;
    const scrollTop = useRef(null);
    if (berhasil) return <AlertSuccessPengaduan setIsOpenForm={setIsOpenForm} value={berhasil} />;
    return (
        <form
            onSubmit={e => {
                e.preventDefault();
                scrollTop.current.scroll({
                    top:0,
                    behavior:'smooth'
                })
                submit();
            }}
            onClick={_ => setShowDropdown(false)}
            className="flex-1 min-h-0 flex flex-col bg-bg text-stone-800"
        >
            <div
            ref={scrollTop}
             className={`flex-1 min-h-0 ${processing ? 'overflow-y-hidden' : 'overflow-y-auto'} scrollbar-thin p-6 space-y-5 relative`}>
                {processing && <LoadingSubmit />}
                <label className="flex items-center justify-between gap-3 p-3 rounded-xl border border-stone-200 bg-white cursor-pointer">
                    <span className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <EyeOff className="w-4 h-4 text-primary" />
                        </span>
                        <span>
                            <span className="block text-xs font-bold text-stone-700">Kirim sebagai anonim</span>
                            <span className="block text-[11px] text-stone-400">Identitas Anda tidak ditampilkan kepada petugas</span>
                        </span>
                    </span>
                    <input
                        type="checkbox"
                        checked={data.is_anonymous}
                        onChange={e => setData('is_anonymous', e.target.checked)}
                        className="w-4 h-4 accent-primary cursor-pointer"
                    />
                </label>

                {!data.is_anonymous && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5 sm:col-span-2">
                            <label htmlFor="nama_pelapor" className={labelClass}>Nama Pelapor</label>
                            <div className="relative">
                                <input id="nama_pelapor" type="text" maxLength={100} value={data.nama_pelapor}
                                    onChange={e => setData('nama_pelapor', e.target.value)}
                                    placeholder="Nama lengkap" className={inputClass} />
                                <User className={iconClass} />
                            </div>
                            {errors.nama_pelapor && <ErrorLabels error={errors.nama_pelapor} />}
                        </div>
                        <div className="space-y-1.5 sm:col-span-2">
                            <label htmlFor="nik" className={labelClass}>NIK</label>
                            <div className="relative">
                                <input id="nik" type="text" inputMode="numeric" maxLength={16} value={data.nik}
                                    onChange={e => setData('nik', e.target.value.replace(/\D/g, ''))}
                                    placeholder="16 digit NIK (opsional)" className={inputClass} />
                                <IdCard className={iconClass} />
                            </div>
                            {errors.nik && <ErrorLabels error={errors.nik} />}
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="email" className={labelClass}>Email</label>
                            <div className="relative">
                                <input id="email" type="email" maxLength={100} value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                    placeholder="nama@email.com" className={inputClass} />
                                <Mail className={iconClass} />
                            </div>
                            {errors.email && <ErrorLabels error={errors.email} />}
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="no_telp" className={labelClass}>No. Telepon</label>
                            <div className="relative">
                                <input id="no_telp" type="tel" maxLength={25} value={data.no_telp}
                                    onChange={e => setData('no_telp', e.target.value)}
                                    placeholder="08xxxxxxxxxx" className={inputClass} />
                                <Phone className={iconClass} />
                            </div>
                            {errors.no_telp && <ErrorLabels error={errors.no_telp} />}
                        </div>
                    </div>
                )}

                <div className="space-y-1.5">
                    <span className={labelClass}>
                        Kategori <span className="text-rose-500">*</span>
                    </span>
                    <div className="relative"
                        onClick={e => {
                            e.stopPropagation();
                            setShowDropdown(!showDropdown);
                        }}
                    >
                        <div className="relative">
                            <input
                                required
                                readOnly
                                value={data.kategori}
                                placeholder="Pilih kategori pengaduan"
                                className="w-full bg-stone-50 border pl-9 pr-9 py-2.5 border-stone-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 cursor-pointer select-none"
                            />
                            <Tag className={iconClass} />
                            <ChevronDown className={`w-4 h-4 text-stone-400 ${showDropdown ? '' : '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none`} />
                        </div>
                        <SelectedropDown
                            OPTIONS={KATEGORI_PENGADUAN}
                            setValue={v => setData(d => ({
                                ...d,
                                kategori: v,
                                // lokasi lama jangan ikut terkirim saat pindah ke kategori tanpa lokasi
                                lokasi: KATEGORI_PENGADUAN.find(k => k.value === v)?.butuhLokasi ? d.lokasi : '',
                            }))}
                            value={data.kategori}
                            showDropDown={showDropdown}
                            Icon={Tag}
                        />
                    </div>
                    {errors.kategori && <ErrorLabels error={errors.kategori} />}
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="judul" className={labelClass}>
                        Judul Pengaduan <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                        <input id="judul" type="text" required maxLength={200} value={data.judul}
                            onChange={e => setData('judul', e.target.value)}
                            placeholder="Contoh: Jalan berlubang di Dusun II" className={inputClass} />
                        <Heading className={iconClass} />
                    </div>
                    <p className="text-[10px] text-stone-400 text-right">{data.judul.length}/200</p>
                    {errors.judul && <ErrorLabels error={errors.judul} />}
                </div>

                {butuhLokasi && (
                    <div className="space-y-1.5">
                        <label htmlFor="lokasi" className={labelClass}>Lokasi Kejadian</label>
                        <div className="relative">
                            <input id="lokasi" type="text" maxLength={255} value={data.lokasi}
                                onChange={e => setData('lokasi', e.target.value)}
                                placeholder="Contoh: Depan masjid Dusun II, RT 02" className={inputClass} />
                            <MapPin className={iconClass} />
                        </div>
                        {errors.lokasi && <ErrorLabels error={errors.lokasi} />}
                    </div>
                )}

                <div className="space-y-1.5">
                    <label htmlFor="isi_pengaduan" className={labelClass}>
                        Isi Pengaduan <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                        <textarea id="isi_pengaduan" required rows={5} value={data.isi_pengaduan}
                            onChange={e => setData('isi_pengaduan', e.target.value)}
                            placeholder="Jelaskan pengaduan Anda secara rinci"
                            className={`${inputClass} resize-none`} />
                        <FileText className="w-4 h-4 text-stone-400 absolute left-3 top-3 pointer-events-none" />
                    </div>
                    {errors.isi_pengaduan && <ErrorLabels error={errors.isi_pengaduan} />}
                </div>

                <div className="space-y-1.5">
                    <span className={labelClass}>Bukti Foto</span>
                    <input
                        id="bukti_foto"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={e => {
                            if (!e.target.files[0]) return;
                            setData('bukti_foto', e.target.files[0]);
                            setPreview(format.fileToUrl(e.target.files[0]));
                        }}
                        className="sr-only"
                    />
                    {/* cek data.bukti_foto juga: reset() setelah kirim mengosongkannya, sementara preview masih terisi */}
                    {preview && data.bukti_foto ? (
                        <div className="relative rounded-xl overflow-hidden border border-stone-200 bg-stone-900">
                            <img src={preview} alt="Pratinjau bukti foto" className="w-full h-48 object-cover" />
                            <div className="absolute inset-x-0 top-0 p-2.5 flex items-center justify-between gap-3 bg-gradient-to-b from-stone-900/75 to-transparent">
                                <p className="text-[11px] font-bold text-white truncate">
                                    {`${data.bukti_foto.name} · ${(data.bukti_foto.size / (1024 * 1024)).toFixed(2)} MB`}
                                </p>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setData('bukti_foto', null);
                                        setPreview(null);
                                    }}
                                    aria-label="Hapus bukti foto"
                                    className="p-1 rounded-lg bg-white/90 hover:bg-white text-stone-700 transition cursor-pointer shrink-0"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <label
                            htmlFor="bukti_foto"
                            className="w-full border-2 border-dashed border-stone-200 hover:border-stone-400 bg-stone-50 hover:bg-stone-100/70 py-6 px-4 rounded-xl flex flex-col items-center justify-center cursor-pointer transition text-center space-y-1"
                        >
                            <Upload className="w-5 h-5 text-stone-400" />
                            <span className="text-xs font-bold text-stone-700">Pilih Foto (opsional)</span>
                            <span className="text-[10px] text-stone-400">Format JPG, PNG, WEBP</span>
                        </label>
                    )}
                    {errors.bukti_foto && <ErrorLabels error={errors.bukti_foto} />}
                </div>
            </div>

            <div className="p-4 px-6 border-t border-stone-200/80 flex items-center justify-end gap-2 shrink-0 bg-bg">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    className="px-4 py-2.5 rounded-xl bg-stone-200 hover:bg-stone-300/80 text-stone-700 text-xs font-bold transition cursor-pointer"
                >
                    Tutup
                </button>
                <button
                    type="submit"
                    disabled={processing}
                    className="px-5 disabled:cursor-not-allowed py-2.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
                >
                    <Send className="w-4 h-4" />
                    <span>Kirim Pengaduan</span>
                </button>
            </div>
        </form>
    );
};
export default AddPengaduan;
