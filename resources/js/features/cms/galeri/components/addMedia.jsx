import { useState } from 'react';
import {
    CheckCircle2,
    ChevronDown,
    Film,
    Heading,
    Image as ImageIcon,
    Link2,
    Tag,
    Upload,
    X,
} from 'lucide-react';
import useAddMedia from '../hooks/useAddMedia';
import ErrorLabels from '../../../../components/errorLabels';
import SelectedropDown from '../../../../components/selectedDropDown';
import { KATEGORI_OPTIONS } from '../utils/helperObjek';
import format from '../../../../utils/format';
import LoadingSubmit from '../../../../components/loadingSubmit';
import ProgresUpload from '../../../../components/progresUpload';
const labelClass = 'block text-xs font-bold text-stone-500 uppercase tracking-wider';
const inputClass = 'w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition';
const iconClass = 'w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none';
const AddMedia = ({ setIsOpenForm, value }) => {
    const {
        data,
        setData,
        progress,
        processing,
        cancel,
        errors,
        submit
    } = useAddMedia(setIsOpenForm, value);
    const [sumber, setSumber] = useState(
        typeof value?.tautan_berkas === 'string' && /^https?:\/\//.test(value.tautan_berkas) ? 'link' : 'file'
    );
    const pakaiFile = data.tipe === 'Foto' || sumber === 'file';
    const [showDropdown, setShowDropdown] = useState(false);
    const isFile = data.tautan_berkas instanceof File;
    // saat edit, berkas lama yang tersimpan di storage langsung dipratinjau
    const [preview, setPreview] = useState(value && sumber === 'file' ? `/storage/${value.tautan_berkas}` : null);
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                submit();
            }}
            onClick={_ => setShowDropdown(false)}
            className="flex-1 min-h-0 flex flex-col bg-bg text-stone-800"
        >
            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-none p-6 space-y-5 relative">
                {processing && <LoadingSubmit />}
                <div className="space-y-1.5">
                    <span className={labelClass}>
                        Tipe Media <span className="text-rose-500">*</span>
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                        {[
                            { tipe: 'Foto', Icon: ImageIcon },
                            { tipe: 'Video', Icon: Film },
                        ].map(({ tipe, Icon }) => (
                            <button
                                key={tipe}
                                type="button"
                                aria-pressed={data.tipe === tipe}
                                onClick={() => {
                                    setData('tipe', tipe);
                                    setSumber('file');
                                }}
                                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${data.tipe === tipe
                                    ? 'bg-primary text-bg border-primary shadow-xs'
                                    : 'bg-stone-50 border-stone-200 text-stone-500 hover:bg-stone-100'
                                    }`}
                            >
                                <Icon className="w-3.5 h-3.5" />
                                {tipe}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="judul" className={labelClass}>
                        Judul Media <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            id="judul"
                            type="text"
                            required
                            maxLength={150}
                            value={data.judul}
                            onChange={(e) => setData('judul', e.target.value.trimStart())}
                            placeholder="Contoh: Gotong Royong Dusun I"
                            className={inputClass}
                        />
                        <Heading className={iconClass} />
                    </div>
                    <p className="text-[10px] text-stone-400 text-right">{data.judul.length}/150</p>
                    {errors.judul && <ErrorLabels error={errors.judul} />}
                </div>

                <div className="space-y-1.5">
                    <label className={labelClass}>
                        Kategori <span className="text-rose-500">*</span>
                    </label>
                    <div className='relative'
                        onClick={e => {
                            e.stopPropagation();
                            setShowDropdown(!showDropdown)
                        }}
                    >
                        <div className="relative">
                            <input
                                required
                                value={data.kategori}
                                readOnly
                                onChange={(e) => setData('kategori', e.target.value)}
                                className={`w-full bg-stone-50 border pl-9 pr-9 py-2.5 border-stone-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 cursor-pointer select-none`}
                            />
                            <Tag className={iconClass} />
                            <ChevronDown className={`w-4 h-4 text-stone-400 ${showDropdown ? '' : '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none`} />
                        </div>
                        <SelectedropDown
                            OPTIONS={KATEGORI_OPTIONS}
                            setValue={v => setData('kategori', v)}
                            value={data.kategori}
                            showDropDown={showDropdown}
                        />
                    </div>
                    {errors.kategori && <ErrorLabels error={errors.kategori} />}
                </div>

                {data.tipe === 'Video' && (
                    <div className="space-y-1.5">
                        <span className={labelClass}>Sumber Video</span>
                        <div className="flex gap-1 p-1 bg-stone-100 rounded-xl w-fit">
                            {[
                                { key: 'file', label: 'Unggah File', Icon: Upload },
                                { key: 'link', label: 'Sisipkan Tautan', Icon: Link2 },
                            ].map(({ key, label, Icon }) => (
                                <button
                                    key={key}
                                    type="button"
                                    aria-pressed={sumber === key}
                                    onClick={() => {
                                        setSumber(key);
                                        setData('tautan_berkas', '');
                                    }}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${sumber === key
                                        ? 'bg-white text-stone-800 shadow-2xs'
                                        : 'text-stone-500 hover:text-stone-800'
                                        }`}
                                >
                                    <Icon className="w-3.5 h-3.5" />
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {pakaiFile ? (
                    <div className="space-y-1.5">
                        <span className={labelClass}>
                            Berkas {data.tipe} <span className="text-rose-500">*</span>
                        </span>
                        <input
                            key={data.tipe}
                            id="tautan_berkas"
                            type="file"
                            accept={data.tipe === 'Foto' ? 'image/jpeg,image/png,image/webp' : 'video/mp4,video/webm,video/quicktime'}
                            onChange={(e) => {
                                e.target.files[0] && setData('tautan_berkas', e.target.files[0])
                                setPreview(format.fileToUrl(e.target.files[0]));
                            }}
                            className="sr-only"
                        />
                        {preview ? (
                            <div className="relative rounded-xl overflow-hidden border border-stone-200 bg-stone-900">
                                {data.tipe === 'Foto'
                                    ? <img src={preview} alt="Pratinjau foto" className="w-full h-48 object-cover" />
                                    : <video src={preview} controls className="w-full h-48 object-contain" />}
                                <div className="absolute inset-x-0 top-0 p-2.5 flex items-center justify-between gap-3 bg-gradient-to-b from-stone-900/75 to-transparent">
                                    <p className="text-[11px] font-bold text-white truncate">
                                        {isFile
                                            ? `${data.tautan_berkas.name} · ${(data.tautan_berkas.size / (1024 * 1024)).toFixed(2)} MB`
                                            : `${data.tipe} saat ini`}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setData('tautan_berkas', '')
                                            setPreview('')
                                        }}
                                        aria-label={`Hapus ${data.tipe.toLowerCase()}`}
                                        className="p-1 rounded-lg bg-white/90 hover:bg-white text-stone-700 transition cursor-pointer shrink-0"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <label
                                htmlFor="tautan_berkas"
                                className="w-full border-2 border-dashed border-stone-200 hover:border-stone-400 bg-stone-50 hover:bg-stone-100/70 py-6 px-4 rounded-xl flex flex-col items-center justify-center cursor-pointer transition text-center space-y-1"
                            >
                                <Upload className="w-5 h-5 text-stone-400" />
                                <span className="text-xs font-bold text-stone-700">Pilih {data.tipe}</span>
                                <span className="text-[10px] text-stone-400">
                                    {data.tipe === 'Foto' ? 'Format JPG, PNG, WEBP' : 'Format MP4, WEBM, MOV'}
                                </span>
                            </label>
                        )}
                    </div>
                ) : (
                    <div className="space-y-1.5">
                        <label htmlFor="tautan_berkas" className={labelClass}>
                            Tautan Video <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                id="tautan_berkas"
                                type="url"
                                required
                                value={data.tautan_berkas}
                                onChange={(e) => setData('tautan_berkas', e.target.value)}
                                placeholder="https://www.youtube.com/watch?v=..."
                                className={inputClass}
                            />
                            <Link2 className={iconClass} />
                        </div>
                        <p className="text-[10px] text-stone-400">Tempel tautan video dari YouTube atau platform lain.</p>
                    </div>
                )}

                <div className="space-y-1.5">
                    <label htmlFor="deskripsi" className={labelClass}>
                        Deskripsi <span className="normal-case font-semibold text-stone-400">(opsional)</span>
                    </label>
                    <textarea
                        id="deskripsi"
                        rows={4}
                        value={data.deskripsi}
                        onChange={(e) => setData('deskripsi', e.target.value.trim())}
                        placeholder="Ceritakan singkat tentang media ini..."
                        className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition resize-none"
                    />
                </div>
            </div>

            <div className="px-6 py-4 border-t border-stone-100 flex items-center justify-end gap-2 shrink-0">
                {!progress ?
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
                            className="px-5 py-2.5 text-xs font-bold text-bg bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer"
                        >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>{value ? 'Simpan Perubahan' : 'Unggah Media'}</span>
                        </button>
                    </>
                    :
                    <ProgresUpload
                        progress={progress}
                        cancel={cancel}
                    />
                }
            </div>
        </form>
    );
};

export default AddMedia;
