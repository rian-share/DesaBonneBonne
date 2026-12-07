import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { STATUS_CONFIG } from "../utils/objekHelperPenyuratan";
import {
    AlertCircle,
    Award,
    CheckCircle2,
    ChevronRight,
    Clock,
    ExternalLink,
    Mail,
    MessageCircle,
    PenTool,
    RefreshCw,
    ShieldCheck,
    UserCheck,
    Users,
    XCircle
} from "lucide-react";
import useNotificationWa from "../hooks/sendNotificationWa";
import { usePage } from "@inertiajs/react";
import TemplateForm from "../../../components/templateForm";
import TandaTangan from "../../ManagementUser/components/tandaTangan";
import { useSendEmailToMasyarakat } from "../hooks/handle_management_penyuratan";
const CardPengajuanSurat = React.memo(({
    data_pengajuan,
    setActiveItemId,
    inspectedItem,
    hitungDurasiTunggu,
    isMenungguTerlaluLama,
    setModalAction,
    user,
    can
}) => {
    const [repeat_send_wa, setRepeat_send_wa] = useState(null);
    const [sendingEmailId, setSendingEmailId] = useState(null);
    const [showTtd, setShowTtd] = useState(false);
    useNotificationWa(repeat_send_wa, setRepeat_send_wa);
    console.log(user);
    const { wa_sekdes } = usePage().props;
    const { processing, submit, errors } = useSendEmailToMasyarakat();
    const handlerTtdDelegasi = (item) => {
        if (user.tanda_tangan_path) {
            setModalAction({
                type: 'paraf_delegasi',
                title: 'Pengesahan & Tanda Tangan Delegasi',
                body: 'Tentukan jenis pelimpahan wewenang (a.n., Plt., atau Plh.) beserta alasan delegasi sebelum surat diterbitkan',
                ...item,
            });
        } else {
            setShowTtd(true);
        }
    }
    return (
        <div className="space-y-3.5">
            {data_pengajuan.map((item) => {
                const statusInfo = STATUS_CONFIG[item.status];
                const isSelected = inspectedItem?.id === item.id;
                const dokumenList = item.dokumen_syarat_json ?? [];
                const durasiTungguParaf = hitungDurasiTunggu(item.verified_at_pelayanan);
                const lamaMenunggu = isMenungguTerlaluLama(item.verified_at_pelayanan, 4);
                return (
                    <motion.div
                        id={item.nomor_pengajuan}
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={() => setActiveItemId(item.id)}
                        className={`p-5 rounded-3xl border transition-all cursor-pointer space-y-4 ${isSelected
                            ? 'bg-white border-primary shadow-md ring-2 ring-primary/15'
                            : 'bg-white/80 hover:bg-white border-stone-200/80 shadow-2xs'
                            }`}
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="px-2.5 py-0.5 rounded-lg bg-primary text-bg font-mono text-[11px] font-bold uppercase">
                                        {item.jenis_surat?.kode_surat || 'SURAT'}
                                    </span>
                                    <span className="font-mono text-xs font-bold text-stone-600">
                                        {item.nomor_pengajuan}
                                    </span>
                                    <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 text-[10px] font-bold">
                                        {item.metode_pengambilan === 'Softfile_Email'
                                            ? 'Softfile Email'
                                            : 'Cetak di Kantor'}
                                    </span>
                                </div>
                                <h3 className="text-sm sm:text-base font-extrabold text-stone-800">
                                    {item.jenis_surat?.nama_surat || 'Jenis Surat Tidak Diketahui'}
                                </h3>
                            </div>

                            <span
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold shrink-0 ${statusInfo.badgeClass}`}
                            >
                                <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dotClass}`} />
                                {statusInfo.label}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div className="p-3 rounded-2xl bg-bg/80 border border-stone-200/70 space-y-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1">
                                    <UserCheck className="w-3 h-3 text-primary" />
                                    Subjek Surat (Warga)
                                </span>
                                <p className="text-xs font-bold text-stone-800 truncate">
                                    {item.penduduk?.nama_lengkap || 'Nama Penduduk'}
                                </p>
                                <p className="text-[11px] font-mono text-stone-500">
                                    NIK: {item.penduduk?.nik || '-'}
                                </p>
                            </div>

                            <div className="p-3 rounded-2xl bg-bg/80 border border-stone-200/70 space-y-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1">
                                    <Users className="w-3 h-3 text-primary" />
                                    Pemohon &amp; Berkas
                                </span>
                                <p className="text-xs font-bold text-stone-800 truncate">
                                    {item.hubungan_pemohon === 'Diri_Sendiri'
                                        ? 'Diajukan Diri Sendiri'
                                        : `Perwakilan (${item.hubungan_pemohon.replace('_', ' ')})`}
                                </p>
                                {item.hubungan_pemohon !== 'Diri_Sendiri' && !item.pemohon && item.form_data_json?.nik_perwakilan && (
                                    <p className="text-[10px] font-bold text-amber-700">
                                        Pemohon bukan warga Desa Bonne-Bonne
                                    </p>
                                )}
                                <p className="text-[11px] text-stone-500">
                                    {dokumenList.length} lampiran syarat &bull; {item.no_hp || item.email}
                                </p>
                            </div>
                        </div>

                        {item.status !== 'Ditolak' && (
                            <div className="space-y-1.5">
                                <div className="grid grid-cols-4 gap-1.5">
                                    {[
                                        { step: 1, title: '1. Masuk' },
                                        { step: 2, title: '2. Verifikasi' },
                                        { step: 3, title: '3. Paraf' },
                                        { step: 4, title: '4. Pengesahan' },
                                    ].map((s) => {
                                        const active = statusInfo.step === s.step;
                                        return (
                                            <div key={s.step} className="space-y-1">
                                                <div
                                                    className={`h-1.5 rounded-full transition-all ${active ? 'bg-primary' : 'bg-stone-200'
                                                        }`}
                                                />
                                                <p
                                                    className={`text-[10px] font-bold ${active ? 'text-primary' : 'text-stone-400'
                                                        }`}
                                                >
                                                    {s.title}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}


                        {item.status === 'Diverifikasi_Pelayanan' && (can.paraf ? (
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="p-3.5 rounded-2xl bg-primary/5 border border-primary/25 space-y-3"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-primary shrink-0" />
                                        <span className="text-xs font-bold text-stone-800">
                                            Menunggu Paraf Sekretaris Desa
                                        </span>
                                    </div>
                                    {durasiTungguParaf && (
                                        <span
                                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${lamaMenunggu
                                                ? 'bg-primary text-bg'
                                                : 'bg-primary/15 text-primary'
                                                }`}
                                        >
                                            Menunggu {durasiTungguParaf}
                                        </span>
                                    )}
                                </div>

                                <p className="text-[11px] text-stone-600 leading-relaxed">
                                    Berkas telah lolos verifikasi Kasi Pelayanan. Kirim ulang pengingat link paraf ke WhatsApp Sekdes atau ambil alih paraf langsung jika Sekdes berhalangan.
                                </p>

                                <div className="grid grid-cols-1  sm:grid-cols-2 gap-2">
                                    {user.role === 'kasi_pelayanan' &&
                                        <button button
                                            type="button"
                                            disabled={repeat_send_wa}
                                            onClick={() => setRepeat_send_wa({
                                                data: {
                                                    nomor_pengajuan: item.nomor_pengajuan,
                                                    nama_surat: item.jenis_surat.nama_surat,
                                                    nama_lengkap: item.penduduk.nama_lengkap,
                                                    nik: item.penduduk.nik,
                                                    no_wa: wa_sekdes,
                                                    target: 'sekdes'
                                                }
                                            })}
                                            className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-primary/10 text-primary border border-primary/30 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-50"
                                        >
                                            <MessageCircle className="w-3.5 h-3.5" />
                                            <span>
                                                {repeat_send_wa
                                                    ? 'Mengirim WA...'
                                                    : 'Kirim Ulang Link Paraf (WA)'}
                                            </span>
                                        </button>
                                    }
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setModalAction({
                                                type: 'preview_to_paraf',
                                                title: 'Pratinjau Draf Surat (Menunggu Paraf)',
                                                body: 'Periksa kemball kesesuaian tata naskah, data pemohon, dan format surat di bawah ini sebelum membubuhkan paraf dan menerbitkan nomor surat.',
                                                url: 'admin.preview.surat',
                                                data: { id: item.id ?? null, status: 'PARAF' },
                                                nama_surat: item.jenis_surat.nama_surat,
                                                kode_surat: item.jenis_surat.kode_surat,
                                                user: user.id,
                                                role: user.role,
                                                handlerTtdDelegasi,
                                                item
                                            });
                                        }}
                                        className={`px-3.5 py-2.5 ${user.role === 'sekdes' ? 'col-span-2' : ''} rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-2xs`}
                                    >
                                        <PenTool className="w-3.5 h-3.5" />
                                        <span>{user?.role === 'sekdes' ? 'Paraf' : 'Ambil Alih Paraf'}</span>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="p-3.5 rounded-2xl bg-primary/5 border border-primary/25 space-y-2">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-primary shrink-0" />
                                        <span className="text-xs font-bold text-stone-800">
                                            Menunggu Paraf Sekretaris Desa
                                        </span>
                                    </div>
                                    {durasiTungguParaf && (
                                        <span
                                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${lamaMenunggu
                                                ? 'bg-primary text-bg'
                                                : 'bg-primary/15 text-primary'
                                                }`}
                                        >
                                            Menunggu {durasiTungguParaf}
                                        </span>
                                    )}
                                </div>

                                <p className="text-[11px] text-stone-600 leading-relaxed">
                                    Berkas telah lolos verifikasi Kasi Pelayanan dan sedang menunggu paraf Sekretaris Desa. Surat akan siap Anda sahkan dan tanda tangani setelah diparaf.
                                </p>
                            </div>
                        ))}

                        {item.status === 'Ditolak' && (
                            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200/80 space-y-2">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                                        <span className="text-xs font-bold text-rose-700">
                                            Pengajuan Ditolak
                                        </span>
                                    </div>
                                    {item.rejected_at && (
                                        <span className="px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-700 text-[10px] font-bold">
                                            {new Date(item.rejected_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                        </span>
                                    )}
                                </div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-rose-400">
                                    Alasan Penolakan
                                </p>
                                <p className="text-[11px] text-stone-600 leading-relaxed">
                                    {item.alasan_penolakan || '-'}
                                </p>
                            </div>
                        )}

                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="pt-2 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2"
                        >
                            <button
                                type="button"
                                onClick={() => setActiveItemId(item.id)}
                                className="text-xs font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                            >
                                <span>Analisis Berkas &amp; Data</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                            </button>

                            <div className="flex flex-wrap items-center gap-2">
                                {(item.status === 'Pending') ? can.verify ?
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setModalAction({
                                                    type: 'reject',
                                                    id_surat: item.id,
                                                    title: 'Tolak Pengajuan Surat',
                                                    body: 'Cantumkan alasan penolakan atau kekurangan berkas secara jelas agar pemohon dapat memahami kendala dan mengajukan ulang permohonannya.',
                                                    user_id: user.id
                                                });
                                            }}
                                            className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition cursor-pointer"
                                        >
                                            Tolak
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => setModalAction({
                                                type: 'verify',
                                                title: 'Verifikasi Berkas Pelayanan',
                                                body: 'Pastikan data pemohon dan seluruh dokumen persyaratan telah lengkap sebelum diteruskan untuk paraf',
                                                data: item
                                            })}
                                            className="px-3.5 py-1.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                                        >
                                            <ShieldCheck className="w-3.5 h-3.5" />
                                            <span>Verifikasi &amp; Kirim WA Paraf</span>
                                        </button>
                                    </>
                                    :
                                    <div className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-700 text-xs font-bold flex items-center gap-1.5 select-none">
                                        <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                        <span>Belum diverifikasi oleh Kasi Pelayanan</span>
                                    </div>
                                    :
                                    ''
                                }

                                {item.status === 'Diparaf' && (
                                    can?.tanda_tangan ? user.role === 'sekdes' ? (
                                        <button
                                            type="button"
                                            onClick={() => handlerTtdDelegasi}
                                            className="px-3.5 py-1.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                                        >
                                            <Award className="w-3.5 h-3.5" />
                                            <span>TTD Delegasi Kepala Desa</span>
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (user.tanda_tangan_path) {
                                                    setModalAction({
                                                        type: 'preview_to_paraf',
                                                        title: 'Pratinjau Surat Sebelum Ditandatangani',
                                                        body: 'Periksa kembali isi surat, data pemohon, dan nomor surat di bawah ini sebelum Anda mengesahkan dan menandatanganinya.',
                                                        url: 'admin.preview.surat',
                                                        data: { id: item.id ?? null, status: 'TTD' },
                                                        nama_surat: item.jenis_surat.nama_surat,
                                                        kode_surat: item.jenis_surat.kode_surat,
                                                        user: user.id,
                                                        role: user.role,
                                                    });
                                                } else {
                                                    setShowTtd(true);
                                                }
                                            }}
                                            className="px-3.5 py-1.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                                        >
                                            <PenTool className="w-3.5 h-3.5" />
                                            <span>Tanda Tangani Surat</span>
                                        </button>
                                    )
                                        : (
                                            <div className="px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-700 text-xs font-semibold flex items-center gap-1.5 select-none">
                                                <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                                <span>Menunggu tanda tangan dari Kepala Desa</span>
                                            </div>
                                        )
                                )}

                                {item.status === 'Disetujui' && item.email_sent_at ? (<div className="px-3.5 py-1.5 rounded-xl bg-primary border shadow-sm text-white text-xs font-semibold flex items-center gap-1.5 select-none">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                                    <span>Surat telah dikirim ke email</span>
                                </div>) : item.status === 'Disetujui' && (
                                    <>
                                        <button
                                            onClick={_ => setModalAction({
                                                type: 'preview_to_paraf',
                                                title: 'Pratinjau Draf Surat (Menunggu Paraf)',
                                                body: 'Periksa kembali kesesuaian tata naskah, data pemohon, dan format surat di bawah ini sebelum membubuhkan paraf dan menerbitkan nomor surat.',
                                                url: 'admin.preview.surat',
                                                data: { id: item.id ?? null, status: 'DiSetujui' },
                                                nama_surat: item.jenis_surat.nama_surat,
                                                kode_surat: item.jenis_surat.kode_surat,
                                                user: user.id,
                                                role: user.role,
                                            })}
                                            className="px-3.5 py-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold flex items-center gap-1.5 transition"
                                        >
                                            <ExternalLink className="w-3.5 h-3.5" />
                                            <span>Lihat PDF Surat</span>
                                        </button>

                                        {item.metode_pengambilan === 'Softfile_Email' ? errors.emailFailed ? (<div className="flex items-center gap-1.5 pl-2.5 pr-1 py-1 rounded-xl bg-rose-50 border border-rose-200/80">
                                            <span className="text-[11px] font-bold text-rose-600 flex items-center gap-1">
                                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                                <span>Gagal kirim email</span>
                                            </span>

                                            <button
                                                type="button"
                                                disabled={processing}
                                                onClick={e => {
                                                    e.preventDefault();
                                                    submit(item.id);
                                                }}
                                                className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer disabled:opacity-50"
                                            >
                                                <RefreshCw
                                                    className={`w-3 h-3 ${sendingEmailId === item.id ? 'animate-spin' : ''
                                                        }`}
                                                />
                                                <span>
                                                    {sendingEmailId === item.id ? 'Mengirim...' : 'Coba Kirim Lagi'}
                                                </span>
                                            </button>
                                        </div>) : (
                                            <button
                                                type="button"
                                                disabled={processing}
                                                onClick={e => {
                                                    e.preventDefault();
                                                    submit(item.id);
                                                }}
                                                className="px-3.5 py-1.5 rounded-xl bg-primary hover:opacity-90 text-bg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
                                            >
                                                <Mail className="w-3.5 h-3.5" />
                                                <span>
                                                    {processing ? 'Mengirim Email...' : 'Kirim Surat ke Email'}
                                                </span>
                                            </button>
                                        ) : (
                                            <button
                                                type="button"
                                                disabled={Boolean(repeat_send_wa) || !item.no_hp}
                                                onClick={() => setRepeat_send_wa({
                                                    data: {
                                                        nomor_pengajuan: item.nomor_pengajuan,
                                                        nomor_surat: item.nomor_surat,
                                                        nama_surat: item.jenis_surat?.nama_surat,
                                                        nama_lengkap: item.penduduk?.nama_lengkap,
                                                        nik: item.penduduk?.nik,
                                                        no_wa: item.no_hp,
                                                        target: 'pemohon'
                                                    }
                                                })}
                                                className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
                                            >
                                                <MessageCircle className="w-3.5 h-3.5" />
                                                <span>
                                                    {repeat_send_wa ? 'Membuka WA...' : 'Info Ambil Surat (WA)'}
                                                </span>
                                            </button>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                );
            })}

            <AnimatePresence>
                {showTtd && (
                    <TemplateForm
                        key="tanda_tangan"
                        Components={TandaTangan}
                        title="Tanda Tangan Digital"
                        body="Goreskan tanda tangan Anda pada area kanvas di bawah ini"
                        setIsOpenForm={setShowTtd}
                        value={{
                            ...user,
                            warning: 'Anda Belum Memiliki Tanda Tangan, Silahkan Buat Terlebih Dahulu!'
                        }}
                    />
                )}
            </AnimatePresence>
        </div >
    );
});

export default CardPengajuanSurat;