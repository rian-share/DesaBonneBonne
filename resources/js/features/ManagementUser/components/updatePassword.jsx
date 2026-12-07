import { useState, useRef } from 'react';
import {
    Lock,
    KeyRound,
    CheckCircle2,
    Eye,
    EyeOff,
    AlertCircle
} from 'lucide-react';
import ErrorLabels from '../../../components/errorLabels';
import LoadingSubmit from '../../../components/loadingSubmit';
import useUpdatePassword from '../hooks/useUpdatePassword';
export default function UpdatePassword({
    setIsOpenForm,
    value = null
}) {
    const { data, setData, errors, processing, submit } = useUpdatePassword(setIsOpenForm, value);
    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const scrollRef = useRef(null);

    return (
        <form
            onSubmit={submit}
            className="flex-1 overflow-hidden flex flex-col bg-bg text-stone-800"
        >
            <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-5 relative">
                {processing && LoadingSubmit && <LoadingSubmit />}
                <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/70 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-[11px] font-semibold text-amber-800 leading-relaxed">
                        Masukkan password lama untuk konfirmasi keamanan sebelum memperbarui ke password baru.
                    </p>
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="password_lama" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        Password Lama <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative flex items-center bg-stone-50 border border-stone-200 rounded-xl overflow-hidden focus-within:border-stone-400 transition">
                        <input
                            id="password_lama"
                            type={showOldPassword ? 'text' : 'password'}
                            value={data.password_lama || ''}
                            onChange={(e) => setData('password_lama', e.target.value)}
                            placeholder="Masukkan password saat ini"
                            className="w-full flex-1 pl-9 pr-10 py-2.5 text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white transition"
                        />
                        <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowOldPassword(!showOldPassword);
                            }}
                            className="mr-3 cursor-pointer text-stone-400 hover:text-stone-600 transition"
                        >
                            {showOldPassword ? (
                                <Eye className="w-4 h-4" />
                            ) : (
                                <EyeOff className="w-4 h-4" />
                            )}
                        </button>
                    </div>
                    {errors.password_lama && (
                        <ErrorLabels error={errors.password_lama} />
                    )}
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="password_baru" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        Password Baru <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative flex items-center bg-stone-50 border border-stone-200 rounded-xl overflow-hidden focus-within:border-stone-400 transition">
                        <input
                            id="password_baru"
                            type={showNewPassword ? 'text' : 'password'}
                            value={data.password_baru || ''}
                            onChange={(e) => setData('password_baru', e.target.value)}
                            placeholder="Masukkan password baru (minimal 8 karakter)"
                            className="w-full flex-1 pl-9 pr-10 py-2.5 text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white transition"
                        />
                        <KeyRound className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowNewPassword(!showNewPassword);
                            }}
                            className="mr-3 cursor-pointer text-stone-400 hover:text-stone-600 transition"
                        >
                            {showNewPassword ? (
                                <Eye className="w-4 h-4" />
                            ) : (
                                <EyeOff className="w-4 h-4" />
                            )}
                        </button>
                    </div>
                    {errors.password_baru && (
                        <ErrorLabels error={errors.password_baru} />
                    )}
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
                    disabled={processing}
                    className="px-5 disabled:bg-primary/70 py-2.5 text-xs font-bold text-bg bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{processing ? 'Menyimpan...' : 'Update Password'}</span>
                </button>
            </div>
        </form>
    );
}