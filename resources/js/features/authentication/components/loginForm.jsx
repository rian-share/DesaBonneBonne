import { useState, useRef } from 'react';
import {
    AtSign,
    Lock,
    LogIn,
    Eye,
    EyeOff,
    ShieldCheck
} from 'lucide-react';
import ErrorLabels from '../../../components/errorLabels';
import LoadingSubmit from '../../../components/loadingSubmit';
import useLogin from '../hooks/useLogin';

export default function LoginForm({
    setIsOpenForm = null
}) {
    const { data, setData, submit, errors, processing } = useLogin();
    const [showPassword, setShowPassword] = useState(false);
    const topScrollRef = useRef(null);
    return (
        <form
            onSubmit={e => {
                e.preventDefault();
                topScrollRef.current.scroll({
                    top: 0,
                    behavior: 'smooth'
                });
                submit();
            }}
            className="flex-1 overflow-hidden flex flex-col bg-bg text-stone-800"
        >
            <div
                ref={topScrollRef}
                className={`flex-1 ${processing ? 'overflow-y-hidden' : 'overflow-y-auto'} scrollbar-thin p-6 space-y-5 relative`}>
                {processing && LoadingSubmit && <LoadingSubmit />}

                <div className="p-3.5 rounded-2xl bg-stone-100/80 border border-stone-200/80 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <ShieldCheck className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                        <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider">
                            Portal Masuk Aparatur Desa
                        </h4>
                        <p className="text-[11px] font-semibold text-stone-500 leading-relaxed mt-0.5">
                            Gunakan kredensial akun operator atau perangkat desa yang terdaftar untuk mengakses dasbor.
                        </p>
                    </div>
                </div>

                {errors.auth && (
                    <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200/70 flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <p className="text-[11px] font-semibold text-rose-800 leading-relaxed">
                            {errors.auth}
                        </p>
                    </div>
                )}

                <div className="space-y-1.5">
                    <label htmlFor="identity" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        NIP/NIPD <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative flex items-center bg-stone-50 border border-stone-200 rounded-xl overflow-hidden focus-within:border-stone-400 transition">
                        <input
                            type="number"
                            value={data.nip_nipd || ''}
                            onChange={(e) => setData('nip_nipd', e.target.value)}
                            placeholder="Masukkan username atau email terdaftar"
                            className="w-full flex-1 pl-9 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white transition"
                        />
                        <AtSign className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.nip_nipd && (
                        <ErrorLabels error={errors.nip_nipd} />
                    )}
                </div>
                <div className="space-y-1.5">
                    <label htmlFor="identity" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                        Email <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative flex items-center bg-stone-50 border border-stone-200 rounded-xl overflow-hidden focus-within:border-stone-400 transition">
                        <input
                            id="identity"
                            type="email"
                            value={data.email || ''}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="Masukkan username atau email terdaftar"
                            className="w-full flex-1 pl-9 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white transition"
                        />
                        <AtSign className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.email && (
                        <ErrorLabels error={errors.email} />
                    )}
                </div>

                <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                        <label htmlFor="password" className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                            Password <span className="text-rose-500">*</span>
                        </label>
                    </div>
                    <div className="relative flex items-center bg-stone-50 border border-stone-200 rounded-xl overflow-hidden focus-within:border-stone-400 transition">
                        <input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            value={data.password || ''}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Masukkan password akun Anda"
                            className="w-full flex-1 pl-9 pr-10 py-2.5 text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:bg-white transition"
                        />
                        <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowPassword(!showPassword);
                            }}
                            className="mr-3 cursor-pointer text-stone-400 hover:text-stone-600 transition"
                        >
                            {showPassword ? (
                                <Eye className="w-4 h-4" />
                            ) : (
                                <EyeOff className="w-4 h-4" />
                            )}
                        </button>
                    </div>
                    {errors.password && (
                        <ErrorLabels error={errors.password} />
                    )}
                </div>

                <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                            type="checkbox"
                            checked={!!data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="w-4 h-4 rounded accent-primary border-stone-300 text-primary focus:ring-primary/30 transition cursor-pointer"
                        />
                        <span className="text-xs font-semibold text-stone-600">
                            Ingat Saya di Perangkat Ini
                        </span>
                    </label>
                </div>
            </div>

            <div className="p-4 px-6 border-t border-stone-200/80 flex items-center justify-end gap-2 shrink-0 bg-bg">
                {setIsOpenForm && (
                    <button
                        type="button"
                        onClick={() => setIsOpenForm(false)}
                        className="px-4 py-2.5 text-xs font-bold text-stone-600 bg-stone-200 hover:bg-stone-300/80 rounded-xl transition cursor-pointer"
                    >
                        Batal
                    </button>
                )}
                <button
                    type="submit"
                    disabled={processing}
                    className="w-full sm:w-auto px-6 disabled:bg-primary/70 py-2.5 text-xs font-bold text-bg bg-primary hover:opacity-90 active:scale-95 rounded-xl shadow-xs transition flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                    <LogIn className="w-4 h-4" />
                    <span>{processing ? 'Proses Masuk...' : 'Masuk Ke Sistem'}</span>
                </button>
            </div>
        </form>
    );
}