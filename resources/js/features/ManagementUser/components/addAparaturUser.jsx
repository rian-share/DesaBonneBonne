import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User,
    Briefcase,
    Shield,
    ChevronDown,
    Check,
    CheckCircle2,
    Mail,
    Phone,
    Lock,
    AtSign,
    IdCard,
    ToggleLeft,
    ToggleRight,
    Image as ImageIcon,
    X,
    Upload,
    Eye,
    EyeOff
} from 'lucide-react';
import useAddAparaturUser from '../hooks/useAddAparaturUser';
import ErrorLabels from '../../../components/errorLabels';
import LoadingSubmit from '../../../components/loadingSubmit';
import { ROLE_OPTIONS } from '../utils/helperManagement';
import format from '../../../utils/format';

export default function AddAparaturUser({
    setIsOpenForm,
    value = undefined
}) {
    const [isUpdate, setIsUpdate] = useState(false);
    const { data, setData, errors, processing, submit } = useAddAparaturUser(setIsOpenForm, value, setIsUpdate);
    const [showDropDown, setShowDropDown] = useState(false);
    const [previewImg, setPreviewImg] = useState(null);
    const [typePassword, setTypePassword] = useState(false);
    const scrollRef = useRef(null);
    return (
        <form
            onSubmit={e => {
                e.preventDefault();
                scrollRef.current.scroll({
                    top: 0,
                    behavior: 'smooth'
                })
                submit();
            }}
            onClick={() => {
                setShowDropDown(false);
            }}
            className="flex-1 overflow-hidden flex flex-col bg-bg text-stone-800"
        >
            <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-5 relative">
                {processing && LoadingSubmit && <LoadingSubmit />}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label htmlFor="nama_operator" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                            Nama Lengkap Operator <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                id="nama_operator"
                                type="text"
                                value={data.nama_operator || ''}
                                onChange={(e) => setData('nama_operator', e.target.value)}
                                placeholder="Contoh: Budi Santoso, S.Kom"
                                className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                            />
                            <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        {errors.nama_operator && (
                            <ErrorLabels error={errors.nama_operator} />
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="jabatan" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                            Jabatan <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                id="jabatan"
                                type="text"
                                value={data.jabatan || ''}
                                onChange={(e) => setData('jabatan', e.target.value)}
                                placeholder="Contoh: Kepala Desa / Kasi Pelayanan"
                                className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                            />
                            <Briefcase className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        {errors.jabatan && (
                            <ErrorLabels error={errors.jabatan} />
                        )}
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="role" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        Peran Akses (`role`) <span className="text-rose-500">*</span>
                    </label>

                    <div
                        className="relative"
                        onClick={e => {
                            e.stopPropagation();
                            setShowDropDown(!showDropDown);
                        }}
                    >
                        <div className="cursor-pointer">
                            <input
                                type="text"
                                placeholder="Pilih Peran Akses Aparatur"
                                readOnly
                                value={data.labelRole || ROLE_OPTIONS.find(r => r.value === data.role)?.label || ''}
                                className="w-full bg-stone-50 border pl-9 pr-9 py-2.5 border-stone-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 cursor-pointer select-none"
                            />
                            <Shield className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <ChevronDown className={`w-4 h-4 text-stone-400 ${showDropDown ? '' : '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200`} />
                        </div>

                        <AnimatePresence>
                            {showDropDown && (
                                <motion.div
                                    key="dropdownRole"
                                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                    transition={{ duration: 0.15, ease: 'easeOut' }}
                                    className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white border border-stone-200/90 rounded-2xl shadow-xl shadow-stone-900/10 p-1.5 space-y-1 max-h-60 overflow-y-auto custom-scrollbar"
                                >
                                    {ROLE_OPTIONS.map((item) => {
                                        const isSelected = data.role === item.value;

                                        return (
                                            <div
                                                key={item.value}
                                                onClick={() => {
                                                    setData(page => ({
                                                        ...page,
                                                        labelRole: item.label,
                                                        role: item.value
                                                    }));
                                                }}
                                                className={`w-full p-2.5 rounded-xl transition flex items-center justify-between gap-3 cursor-pointer ${isSelected
                                                    ? 'bg-primary/10 border border-stone-200/80'
                                                    : 'hover:bg-stone-50'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-2.5 min-w-0">
                                                    <div className="w-7 h-7 rounded-lg bg-stone-100 text-stone-600 flex items-center justify-center shrink-0 font-mono text-[10px] font-bold">
                                                        <Shield className="w-3.5 h-3.5 text-primary" />
                                                    </div>
                                                    <div className="truncate">
                                                        <p className="text-xs font-bold text-stone-800 truncate">
                                                            {item.label} <span className="font-mono text-[10px] text-stone-400">({item.value})</span>
                                                        </p>
                                                        <p className="text-[10px] text-stone-400 truncate">
                                                            {item.desc}
                                                        </p>
                                                    </div>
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

                    {errors.role && (
                        <ErrorLabels error={errors.role} />
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label htmlFor="nip_nipd" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                            NIP / NIPD <span className="text-stone-400 font-normal">(Opsional)</span>
                        </label>
                        <div className="relative">
                            <input
                                id="nip_nipd"
                                type="text"
                                value={data.nip_nipd || ''}
                                onChange={(e) => setData('nip_nipd', e.target.value)}
                                placeholder="19850312 201001 1 002"
                                className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                            />
                            <IdCard className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        {errors.nip_nipd && (
                            <ErrorLabels error={errors.nip_nipd} />
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="username" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                            Username <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                id="username"
                                type="text"
                                value={data.username || ''}
                                onChange={(e) => setData('username', e.target.value)}
                                placeholder="budi.kades"
                                className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                            />
                            <AtSign className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        {errors.username && (
                            <ErrorLabels error={errors.username} />
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label htmlFor="email" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                            Email <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                id="email"
                                type="email"
                                value={data.email || ''}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="budi@desa.id"
                                className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                            />
                            <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        {errors.email && (
                            <ErrorLabels error={errors.email} />
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="no_hp" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                            No. WhatsApp / HP <span className="text-stone-400 font-normal">(Notifikasi WA)</span>
                        </label>
                        <div className="relative">
                            <input
                                id="no_hp"
                                type="text"
                                value={data.no_hp || ''}
                                onChange={(e) => setData('no_hp', e.target.value)}
                                placeholder="081234567890"
                                className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                            />
                            <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        {errors.no_hp && (
                            <ErrorLabels error={errors.no_hp} />
                        )}
                    </div>
                </div>

                {value?.id ? '' : (
                    <div className="space-y-1.5">
                        <label htmlFor="password" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                            Password <span className="text-rose-500">{value ? '' : '*'}</span>
                        </label>
                        <div className="relative flex items-center bg-stone-50 border border-stone-200 rounded-xl overflow-hidden">
                            <input
                                id="password"
                                type={`${typePassword ? 'text' : 'password'}`}
                                value={data.password || ''}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="Masukkan Password Dari Akun"
                                className="w-full flex-1 pl-9 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                            />
                            <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <button
                                type='button'
                                onClick={e => {
                                    e.stopPropagation();
                                    setTypePassword(!typePassword)
                                }}
                                className='mr-3'>
                                {typePassword ?
                                    <Eye className="w-4 h-full mx-auto cursor-pointer z-50 text-stone-400 pointer-events-none" />
                                    :
                                    <EyeOff className="w-4 h-full mx-auto cursor-pointer z-50 text-stone-400 pointer-events-none" />
                                }
                            </button>
                        </div>
                        {errors.password && (
                            <ErrorLabels error={errors.password} />
                        )}
                    </div>
                )
                }

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    <div className="space-y-1.5">
                        <label htmlFor="foto_profil" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                            Foto Profil <span className="text-stone-400 font-normal">(Opsional)</span>
                        </label>

                        <div className="flex items-center gap-3 p-2 justify-center bg-stone-50 border border-stone-200 rounded-xl">
                            {(previewImg || data.foto_profil) ? (
                                <div className="relative rounded-2xl flex justify-center overflow-hidden border border-slate-200 bg-slate-100">
                                    <div className="h-44 sm:h-48 w-full mx-auto">
                                        <img
                                            src={previewImg ?? `/storage/${data.foto_profil}`}
                                            alt="Preview Gambar Listing"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPreviewImg(null);
                                            setData('foto_profil', null);
                                        }}
                                        className="absolute top-1 right-2.5 p-2.5 bg-rose-600 hover:bg-rose-700 active:scale-95 text-white rounded-full text-xs font-semibold flex items-center gap-1 shadow-md transition cursor-pointer z-10"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>

                                    <span className="absolute bottom-2.5 left-2.5 bg-black/60 backdrop-blur-md text-white text-[10px] font-medium px-2 py-0.5 rounded-md">
                                        Foto Profil
                                    </span>
                                </div>
                            ) : (
                                <div className="relative border-2 border-dashed border-slate-200 hover:border-primary/50 bg-slate-50/50 hover:bg-slate-50 rounded-2xl p-4 transition-all text-center w-full">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={e => {
                                            const foto = e.target.files?.[0];
                                            if (foto) {
                                                setData('foto_profil', foto);
                                                const url = format.fileToUrl(foto);
                                                setPreviewImg(url);
                                            }
                                        }}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    <div className="flex flex-col items-center justify-center space-y-1">
                                        <div className="p-2 bg-primary/10 text-primary rounded-xl">
                                            <Upload className="w-5 h-5" />
                                        </div>
                                        <p className="text-xs font-semibold text-slate-700">Klik untuk unggah foto profil</p>
                                        <p className="text-[11px] text-slate-400">Format PNG, JPG, WEBP (Maksimal 1 Gambar)</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {errors.foto_profil && (
                            <ErrorLabels error={errors.foto_profil} />
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                            Status Akun
                        </label>
                        <button
                            type="button"
                            onClick={() => setData('is_active', data.is_active !== undefined ? !data.is_active : false)}
                            className={`w-full py-2 px-3 rounded-xl border flex items-center justify-between transition cursor-pointer ${data.is_active !== false
                                ? 'bg-primary border-primary/50 text-white'
                                : 'bg-rose-50/60 border-rose-200 text-rose-700'
                                }`}
                        >
                            <span className="text-xs font-bold">
                                {data.is_active !== false ? 'Aktif (Dapat Login)' : 'Dibekukan (Non-Aktif)'}
                            </span>
                            {data.is_active !== false ? (
                                <ToggleRight className="w-6 h-6 text-white" />
                            ) : (
                                <ToggleLeft className="w-6 h-6 text-rose-500" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <div className="p-4 px-6 border-t border-stone-200/80 flex items-center justify-end gap-2 shrink-0 bg-bg">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    className="px-4 py-2.5 text-xs font-bold text-stone-600 bg-stone-200 hover:bg-stone-300/80 rounded-xl transition cursor-pointer"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={processing || isUpdate}
                    className="px-5 disabled:bg-primary/70 py-2.5 text-xs font-bold text-bg bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{processing ? 'Menyimpan...' : value ? 'Simpan Perubahan' : 'Tambah Operator'}</span>
                </button>
            </div>
        </form>
    );
}