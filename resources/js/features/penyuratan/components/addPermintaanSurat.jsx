import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    IdCard,
    Users,
    ChevronDown,
    Check,
    CheckCircle2,
    Mail,
    Phone,
    Sprout,
    Send,
    X,
    Upload,
    FileCheck2,
    ShieldUser,
    Camera,
    ImageIcon,
    Award,
    Trees,
} from 'lucide-react';
import useAddPermintaanSurat from '../hooks/useAddPermintaanSurat';
import ErrorLabels from '../../../components/errorLabels';
import LoadingSubmit from '../../../components/loadingSubmit';
import format from '../../../utils/format';
import { HUBUNGAN_PEMOHON_OPTIONS, METODE_PENGAMBILAN_OPTIONS, FORM_SCHEMA_FIELDS, DUSUN_DOMISILI } from '../utils/objekHelperPenyuratan';
import AlertSuccessPermintaan from './alertSuccesPermintaan';
import { usePage } from '@inertiajs/react';
import ProgresUpload from '../../../components/progresUpload';
import AddPengikutSuratPindah from './addPengikutSuratPindah';
import SelectedropDown from '../../../components/selectedDropDown';
import { PENDIDIKAN } from '../utils/objekHelperPenyuratan';
export default function AddPermintaanSurat({
    setIsOpenForm,
    jenisSuratOptions = [],
}) {
    const { status = '', penjelasan_pengajuan = [], message = '' } = usePage().props.flash ?? {};
    console.log(usePage().props);
    const { data, setData, cancel, progress, processing, errors, submit } = useAddPermintaanSurat(jenisSuratOptions);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [previewDokumen, setPreviewDokumen] = useState([]);
    const [dropdownPendidikan, setDropdownPendidikan] = useState(false);
    const scrollRef = useRef(null);
    console.log(data.form_data_json);
    const handleUploadDokumen = (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;

        const currentFiles = Array.isArray(data.dokumen_syarat_json) ? data.dokumen_syarat_json : [];
        const newPreviews = files.map((file) => ({
            name: file.name,
            size: (file.size / 1024).toFixed(1) + ' KB',
            url: format?.fileToUrl ? format.fileToUrl(file) : URL.createObjectURL(file),
        }));

        setData('dokumen_syarat_json', [...currentFiles, ...files]);
        setPreviewDokumen((prev) => [...prev, ...newPreviews]);
    };

    const handleRemoveDokumen = (index) => {
        const currentFiles = Array.isArray(data.dokumen_syarat_json) ? [...data.dokumen_syarat_json] : [];
        currentFiles.splice(index, 1);
        setData('dokumen_syarat_json', currentFiles);

        setPreviewDokumen((prev) => prev.filter((_, idx) => idx !== index));
    };
    console.log(data.jenis_surat_id)
    return (
        <>{
            status ? <AlertSuccessPermintaan
                setIsOpenForm={setIsOpenForm}
                value={{
                    ...penjelasan_pengajuan,
                    title: message,
                    body: 'Permohonan administrasi Anda telah masuk ke sistem pelayanan desa dan sedang menunggu proses verifikasi petugas.'
                }}
            />
                :
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        scrollRef.current?.scroll({
                            top: 0,
                            behavior: 'smooth'
                        });
                        submit();
                    }}
                    onClick={() => {
                        setActiveDropdown(null);
                    }}
                    className="flex-1 overflow-hidden flex flex-col bg-bg text-stone-800"
                >
                    <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin p-4 sm:p-6 space-y-5 relative">
                        {processing && LoadingSubmit && <LoadingSubmit />}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label htmlFor="hubungan_pemohon" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                                    Hubungan Pemohon <span className="text-rose-500">*</span>
                                </label>
                                <div
                                    className="relative"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveDropdown('Hubungan')
                                    }}
                                >
                                    <div className="cursor-pointer">
                                        <input
                                            id="hubungan_pemohon"
                                            type="text"
                                            placeholder="Pilih Hubungan Pemohon"
                                            readOnly
                                            value={HUBUNGAN_PEMOHON_OPTIONS.find((h) => h.value === data.hubungan_pemohon).value}
                                            className="w-full bg-stone-50 border pl-9 pr-9 py-2.5 border-stone-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 cursor-pointer select-none"
                                        />
                                        <Users className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                        <ChevronDown className={`w-4 h-4 text-stone-400 ${activeDropdown === 'hubungan' ? '' : '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200`} />
                                    </div>

                                    <AnimatePresence>
                                        {activeDropdown === 'Hubungan' && (
                                            <motion.div
                                                key="dropdownHubungan"
                                                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                                transition={{ duration: 0.15, ease: 'easeOut' }}
                                                className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white border border-stone-200/90 rounded-2xl shadow-xl shadow-stone-900/10 p-1.5 space-y-1 max-h-60 overflow-y-auto custom-scrollbar"
                                            >
                                                {HUBUNGAN_PEMOHON_OPTIONS.map((item) => {
                                                    const isSelected = (data.hubungan_pemohon || 'Diri_Sendiri') === item.value;
                                                    return (
                                                        <div
                                                            key={item.value}
                                                            onClick={e => {
                                                                e.stopPropagation();
                                                                setData('hubungan_pemohon', item.value)
                                                                setActiveDropdown(null);
                                                            }}
                                                            className={`w-full p-2.5 rounded-xl transition flex items-center justify-between gap-3 cursor-pointer ${isSelected
                                                                ? 'bg-primary/10 border border-stone-200/80'
                                                                : 'hover:bg-stone-50'
                                                                }`}
                                                        >
                                                            <div className="flex items-center gap-2.5 min-w-0">
                                                                <div className="w-7 h-7 rounded-lg bg-stone-100 text-stone-600 flex items-center justify-center shrink-0">
                                                                    <Users className="w-3.5 h-3.5 text-primary" />
                                                                </div>
                                                                <div className="truncate">
                                                                    <p className="text-xs font-bold text-stone-800 truncate">{item.label}</p>
                                                                    <p className="text-[10px] text-stone-400 truncate">{item.desc}</p>
                                                                </div>
                                                            </div>
                                                            {isSelected && <Check className="w-4 h-4 text-primary shrink-0" />}
                                                        </div>
                                                    );
                                                })}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                                {errors.hubungan_pemohon && <ErrorLabels error={errors.hubungan_pemohon} />}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {data.hubungan_pemohon !== 'Diri_Sendiri'
                                &&
                                (
                                    <>
                                        <div className="space-y-1.5">
                                            <label htmlFor="perwakilan" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                                                NIK Anda (Perwakilan) <span className="text-rose-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <input
                                                    id="perwakilan"
                                                    type="number"
                                                    maxLength={16}
                                                    value={data.nik_perwakilan || ''}
                                                    onChange={(e) => setData('nik_perwakilan', e.target.value)}
                                                    placeholder="Silahkan Masukkan Nik Anda"
                                                    className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                                                />
                                                <ShieldUser className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            </div>
                                            {errors.nik_perwakilan && <ErrorLabels error={errors.nik_perwakilan} />}
                                        </div>
                                    </>
                                )
                            }
                            {jenisSuratOptions.form_schema_json.length > 0 && (
                                <>
                                    {jenisSuratOptions.form_schema_json.filter(v => v.type !== 'repeater').map(v => {
                                        const Icon = FORM_SCHEMA_FIELDS[v.name]
                                        if (v.name === 'dusun_domisili') {
                                            return (
                                                <div className='space-y-1.5'>
                                                    <label htmlFor={v.name} className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                                                        {v.label} <span className="text-rose-500">*</span>
                                                    </label>
                                                    <div
                                                        className='relative'
                                                        onClick={e => {
                                                            e.stopPropagation();
                                                            setDropdownPendidikan(!dropdownPendidikan)
                                                        }}
                                                    >
                                                        <div className="cursor-pointer">
                                                            <input
                                                                type="text"
                                                                placeholder={`Pilih ${v.label} `}
                                                                readOnly
                                                                value={data.form_data_json?.[v.name] || ''}
                                                                className="w-full bg-stone-50 border pl-9 pr-9 py-2.5 border-stone-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 cursor-pointer select-none"
                                                            />
                                                            <Icon className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                                            <ChevronDown className={`w-4 h-4 text-stone-400 ${dropdownPendidikan ? '' : '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200`} />
                                                        </div>
                                                        <SelectedropDown
                                                            OPTIONS={DUSUN_DOMISILI}
                                                            showDropDown={dropdownPendidikan}
                                                            setValue={val => {
                                                                setData('form_data_json', {
                                                                    ...data.form_data_json,
                                                                    [v.name]: val
                                                                })
                                                                setDropdownPendidikan(false)
                                                            }}
                                                            value={data.form_data_json?.[v.name]}
                                                            Icon={Trees}
                                                        />
                                                    </div>
                                                </div>
                                            )
                                        }
                                        if (v.name === 'pendidikan_terakhir') {
                                            return (
                                                <div className='space-y-1.5'>
                                                    <label htmlFor={v.name} className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                                                        {v.label} <span className="text-rose-500">*</span>
                                                    </label>
                                                    <div
                                                        className='relative'
                                                        onClick={e => {
                                                            e.stopPropagation();
                                                            setDropdownPendidikan(!dropdownPendidikan)
                                                        }}
                                                    >
                                                        <div className="cursor-pointer">
                                                            <input
                                                                type="text"
                                                                placeholder={`Pilih ${v.label} `}
                                                                readOnly
                                                                value={data.form_data_json?.[v.name] || ''}
                                                                className="w-full bg-stone-50 border pl-9 pr-9 py-2.5 border-stone-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 cursor-pointer select-none"
                                                            />
                                                            <Icon className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                                            <ChevronDown className={`w-4 h-4 text-stone-400 ${dropdownPendidikan ? '' : '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200`} />
                                                        </div>
                                                        <SelectedropDown
                                                            OPTIONS={PENDIDIKAN}
                                                            showDropDown={dropdownPendidikan}
                                                            setValue={val => {
                                                                setData('form_data_json', {
                                                                    ...data.form_data_json,
                                                                    [v.name]: val
                                                                })
                                                                setDropdownPendidikan(false)
                                                            }}
                                                            value={data.form_data_json?.[v.name]}
                                                            Icon={Award}
                                                        />
                                                    </div>
                                                </div>
                                            )
                                        }
                                        return (<div className="space-y-1.5">
                                            <label htmlFor={v.name} className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                                                {v.label} <span className="text-rose-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <input
                                                    id={v.name}
                                                    type={v.type}
                                                    value={data.form_data_json[v.name] || ''}
                                                    onChange={(e) => setData('form_data_json', {
                                                        ...data.form_data_json,
                                                        [v.name]: e.target.value
                                                    })}
                                                    placeholder={`Silahkan Masukkan ${v.label} Anda`}
                                                    className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                                                    required={v.required}
                                                />
                                                <Icon className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            </div>
                                        </div>
                                        )
                                    })
                                    }
                                </>
                            )}
                            {jenisSuratOptions.form_schema_json?.at(-1)?.fields && <div className="sm:col-span-2">
                                <AddPengikutSuratPindah
                                    fieldPengikut={jenisSuratOptions.form_schema_json.at(-1)}
                                    setData={setData}
                                    data={data}
                                />
                            </div>}
                            <div className="space-y-1.5">
                                <label htmlFor="nik_warga" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                                    {data.hubungan_pemohon === 'Diri_Sendiri' ? 'Silahkan Masukkan Nik Anda' : 'Nik Warga Yang Di Wakilkan'} <span className="text-rose-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        id="nik_warga"
                                        type="number"
                                        value={data.nik_warga || ''}
                                        onChange={(e) => setData('nik_warga', e.target.value)}
                                        placeholder="Silahkan Masukkan Nik Warga Yang Di Wakilkan"
                                        className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                                    />
                                    <IdCard className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                </div>
                                {errors.nik_warga && <ErrorLabels error={errors.nik_warga} />}
                            </div>
                        </div>



                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label htmlFor="email" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                                    Email Pemohon <span className="text-rose-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email || ''}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="pemohon@email.com"
                                        className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                                    />
                                    <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                </div>
                                {errors.email && <ErrorLabels error={errors.email} />}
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
                                {errors.no_hp && <ErrorLabels error={errors.no_hp} />}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                            <div className="space-y-1.5">
                                <label htmlFor="metode_pengambilan" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                                    Metode Pengambilan <span className="text-rose-500">*</span>
                                </label>
                                <div
                                    className="relative"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveDropdown('metode');
                                    }}
                                >
                                    <div className="cursor-pointer relative">
                                        <input
                                            id="metode_pengambilan"
                                            type="text"
                                            placeholder="Pilih Metode Pengambilan"
                                            readOnly
                                            value={METODE_PENGAMBILAN_OPTIONS.find((m) => m.value === (data.metode_pengambilan || 'Softfile_Email'))?.label || ''}
                                            className="w-full bg-stone-50 border pl-9 pr-9 py-2.5 border-stone-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 cursor-pointer select-none"
                                        />
                                        <Send className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                        <ChevronDown className={`w-4 h-4 text-stone-400 ${activeDropdown === 'metode' ? '' : '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200`} />
                                    </div>

                                    <AnimatePresence>
                                        {activeDropdown === 'metode' && (
                                            <motion.div
                                                key="dropdownMetode"
                                                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                                transition={{ duration: 0.15, ease: 'easeOut' }}
                                                className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white border border-stone-200/90 rounded-2xl shadow-xl shadow-stone-900/10 p-1.5 space-y-1"
                                            >
                                                {METODE_PENGAMBILAN_OPTIONS.map((item) => {
                                                    const isSelected = (data.metode_pengambilan || 'Softfile_Email') === item.value;
                                                    return (
                                                        <div
                                                            key={item.value}
                                                            onClick={e => {
                                                                e.stopPropagation();
                                                                setData('metode_pengambilan', item.value);
                                                                setActiveDropdown(null);
                                                            }}
                                                            className={`w-full p-2.5 rounded-xl transition flex items-center justify-between gap-3 cursor-pointer ${isSelected
                                                                ? 'bg-primary/10 border border-stone-200/80'
                                                                : 'hover:bg-stone-50'
                                                                }`}
                                                        >
                                                            <div className="truncate">
                                                                <p className="text-xs font-bold text-stone-800 truncate">{item.label}</p>
                                                                <p className="text-[10px] text-stone-400 truncate">{item.desc}</p>
                                                            </div>
                                                            {isSelected && <Check className="w-4 h-4 text-primary shrink-0" />}
                                                        </div>
                                                    );
                                                })}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                                {errors.metode_pengambilan && <ErrorLabels error={errors.metode_pengambilan} />}
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <label htmlFor="dokumen_syarat_json" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                                    Dokumen Persyaratan (Foto) <span className="text-rose-500">*</span>
                                </label>

                                <div className="p-3 bg-stone-50 border border-stone-200 rounded-2xl space-y-3">
                                    <div className="p-3 bg-white border border-stone-200/90 rounded-xl space-y-2">
                                        <div className="flex items-start justify-between gap-2">
                                            <span className="text-[11px] font-bold text-stone-600 uppercase tracking-wider flex items-center gap-1.5 min-w-0">
                                                <Camera className="w-3.5 h-3.5 text-primary shrink-0" />
                                                <span>Foto Dokumen yang Wajib Dilampirkan</span>
                                            </span>
                                            <span className="text-[10px] font-semibold text-stone-400 shrink-0 whitespace-nowrap">
                                                {jenisSuratOptions?.persyaratan_json?.length} Berkas
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-1.5">
                                            {jenisSuratOptions?.persyaratan_json.map((labelSyarat, index) => {
                                                const isUploaded = Boolean(previewDokumen[index]);

                                                return (
                                                    <div
                                                        key={index}
                                                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition max-w-full break-words ${isUploaded
                                                            ? 'bg-primary/10 border-primary/30 text-primary'
                                                            : 'bg-stone-50 border-stone-200/90 text-stone-700'
                                                            }`}
                                                    >
                                                        <ImageIcon className={`w-3.5 h-3.5 shrink-0 ${isUploaded ? 'text-primary' : 'text-stone-400'}`} />
                                                        <span>{index + 1}. {labelSyarat}</span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="relative border-2 border-dashed border-slate-200 hover:border-primary/50 bg-white/70 hover:bg-white rounded-2xl p-4 transition-all text-center w-full">
                                        <input
                                            id="dokumen_syarat_json"
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={handleUploadDokumen}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        />
                                        <div className="flex flex-col items-center justify-center space-y-1">
                                            <div className="p-2 bg-primary/10 text-primary rounded-xl">
                                                <Upload className="w-4 h-4" />
                                            </div>
                                            <p className="text-xs font-semibold text-slate-700">
                                                Klik untuk unggah foto dokumen persyaratan
                                            </p>
                                            <p className="text-[10px] text-slate-400">
                                                Format JPG, PNG, WEBP (Bisa memilih beberapa foto sekaligus)
                                            </p>
                                        </div>
                                    </div>

                                    {previewDokumen.length > 0 && (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                            {previewDokumen.map((file, idx) => (
                                                <div
                                                    key={idx}
                                                    className="flex items-center justify-between gap-2.5 p-2 bg-white border border-stone-200/80 rounded-xl shadow-2xs"
                                                >
                                                    <div className="flex items-center gap-2.5 min-w-0">
                                                        {file.url ? (
                                                            <img
                                                                src={file.url}
                                                                alt={file.name}
                                                                className="w-11 h-11 rounded-lg object-cover border border-stone-200 shrink-0 bg-stone-100"
                                                            />
                                                        ) : (
                                                            <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                                                <FileCheck2 className="w-5 h-5" />
                                                            </div>
                                                        )}

                                                        <div className="min-w-0">
                                                            <p className="text-xs font-bold text-stone-700 truncate">{file.name}</p>
                                                            <p className="text-[10px] text-stone-400">{file.size}</p>
                                                        </div>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleRemoveDokumen(idx)}
                                                        className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition cursor-pointer shrink-0"
                                                    >
                                                        <X className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {errors.dokumen_syarat_json && <ErrorLabels error={errors.dokumen_syarat_json} />}
                            </div>
                        </div>
                    </div>

                    <div className="p-4 sm:px-6 border-t border-stone-200/80 flex flex-wrap items-center justify-end gap-2 shrink-0 bg-bg">
                        {
                            progress ? <ProgresUpload progress={progress} cancel={cancel} />
                                :
                                <>
                                    <button
                                        type="button"
                                        onClick={() => setIsOpenForm(false)}
                                        className="px-4 py-2.5 text-xs font-bold text-stone-600 bg-stone-200 hover:bg-stone-300/80 rounded-xl transition cursor-pointer"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="px-5 disabled:bg-primary/70 py-2.5 text-xs font-bold text-bg bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                    >
                                        <CheckCircle2 className="w-4 h-4" />
                                        <span>{processing ? 'Menyimpan...' : 'Ajukan Surat'}</span>
                                    </button>
                                </>
                        }
                    </div>
                </form >
        }
        </>
    );
}