import SelectedropDown from '../../../components/selectedDropDown';
import {
    Award,
    FileSignature,
    FileText,
    Info,
    AlertCircle,
    ChevronDown,
    Shield
} from 'lucide-react';
import { useState } from 'react';
import { OPSI_PENGESAHAN } from '../utils/objekHelperPenyuratan';
import { TEMPLATE_ALASAN } from '../utils/objekHelperPenyuratan';
import { usePage } from '@inertiajs/react';
import useTtdDelegasi from '../hooks/usettdDelegasi';
import LoadingSubmit from '../../../components/loadingSubmit';
export default function TtdPerwakilan({
    setIsOpenForm,
    value = undefined
}) {
    const [dropdownPengesahan, setDropdownPengesahan] = useState(false);
    const { user } = usePage().props;
    console.log(value.id)
    const {
        data,
        setData,
        submit,
        processing,
        errors,
    } = useTtdDelegasi(setIsOpenForm, user, value.id);
    return (
        <form
            onSubmit={submit}
            onClick={_ => {
                setDropdownPengesahan(false)
            }}
            className="flex-1 overflow-hidden flex flex-col bg-bg text-stone-800"
        >
            <div className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-5 relative">
                {processing && <LoadingSubmit />}
                <div className="p-3.5 rounded-2xl bg-white border border-stone-200/90 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                            <FileText className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                            <p className="font-bold text-stone-800 truncate">
                                {value.jenis_surat?.nama_surat || 'Pengajuan Surat'}
                            </p>
                            <p className="text-[11px] text-stone-500 truncate">
                                Pemohon: <span className="font-semibold text-stone-700">{value.penduduk?.nama_lengkap || '-'}</span>
                            </p>
                        </div>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-stone-500 bg-stone-100 px-2.5 py-1 rounded-lg shrink-0">
                        {value.nomor_pengajuan || '-'}
                    </span>
                </div>

                <div className="space-y-2 relative">
                    <label className="block text-xs font-bold text-stone-700">
                        Jenis Pengesahan <span className="text-rose-500">*</span>
                    </label>
                    <div className="cursor-pointer relative" onClick={e => {
                        e.stopPropagation();
                        setDropdownPengesahan(!dropdownPengesahan)
                    }}>
                        <input
                            type="text"
                            placeholder="Pilih jenis pengesahan (a.n. / Plt. / Plh.)"
                            readOnly
                            value={OPSI_PENGESAHAN.find(r => r.value === data.opsi_pengesahan)?.label || ''}
                            className="w-full bg-stone-50 border pl-9 pr-9 py-2.5 border-stone-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 cursor-pointer select-none"
                        />
                        <Shield className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <ChevronDown className={`w-4 h-4 text-stone-400 ${dropdownPengesahan ? '' : '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200`} />
                    </div>
                    <SelectedropDown
                        OPTIONS={OPSI_PENGESAHAN}
                        showDropDown={dropdownPengesahan}
                        setValue={item => {
                            setData('opsi_pengesahan', item)
                            setDropdownPengesahan(false)
                        }}
                        value={data.opsi_pengesahan}
                    />
                    {errors.opsi_pengesahan && (
                        <p className="text-[11px] text-rose-600 flex items-center gap-1 mt-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.opsi_pengesahan}</span>
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <label
                        htmlFor="signed_by_user_id"
                        className="block text-xs font-bold text-stone-700"
                    >
                        Pejabat Penandatangan <span className="text-rose-500">*</span>
                    </label>
                    <div className="p-3.5 rounded-xl bg-white border border-stone-200/90 flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                <FileSignature className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="font-bold text-stone-800">
                                    {user?.nama_operator || 'Pejabat Aktif'}
                                </p>
                                <p className="text-[11px] text-stone-400 uppercase tracking-wide">
                                    Role: {user?.jabatan}
                                </p>
                            </div>
                        </div>
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-primary/10 text-primary">
                            Penandatangan Aktif
                        </span>
                    </div>
                </div>

                <div className="space-y-2 p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80">
                    <div className="flex items-center justify-between">
                        <label
                            htmlFor="alasan_delegasi"
                            className="text-xs font-bold text-amber-900 flex items-center gap-1.5"
                        >
                            <Info className="w-3.5 h-3.5 text-amber-600" />
                            <span>Alasan Delegasi Pengesahan</span>
                        </label>
                        <span className="text-[10px] font-mono text-amber-700/80">
                            {data.alasan_delegasi.length}/255
                        </span>
                    </div>

                    <textarea
                        id="alasan_delegasi"
                        rows={2}
                        maxLength={255}
                        value={data.alasan_delegasi}
                        onChange={(e) => setData('alasan_delegasi', e.target.value)}
                        placeholder="Contoh: Kepala Desa sedang melaksanakan dinas luar kota..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-200 text-xs text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition resize-none"
                    />

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {TEMPLATE_ALASAN.map((teks, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setData('alasan_delegasi', teks)}
                                className="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-100/80 border border-amber-200/80 text-[10px] font-semibold text-amber-800 transition cursor-pointer"
                            >
                                + {teks}
                            </button>
                        ))}
                    </div>

                    {errors.alasan_delegasi && (
                        <p className="text-[11px] text-rose-600 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.alasan_delegasi}</span>
                        </p>
                    )}
                </div>
            </div>

            <div className="p-4 px-6 border-t border-stone-200/80 flex items-center justify-end gap-2 shrink-0 bg-bg">
                <button
                    type="button"
                    onClick={() => setIsOpenForm(false)}
                    disabled={processing}
                    className="px-4 py-2.5 rounded-xl bg-stone-200 hover:bg-stone-300/80 text-stone-700 text-xs font-bold transition cursor-pointer disabled:opacity-50"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={processing}
                    className="px-5 py-2.5 rounded-xl bg-primary hover:opacity-90 active:scale-95 text-bg text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer disabled:opacity-50"
                >
                    <Award className="w-4 h-4" />
                    <span>{processing ? 'Mengesahkan...' : 'Sahkan & TTD Surat'}</span>
                </button>
            </div>
        </form>
    );
}