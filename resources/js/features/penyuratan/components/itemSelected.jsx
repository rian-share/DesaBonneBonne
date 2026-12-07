import React from "react";
import { AlertTriangle, Eye, Mail, PenTool, Phone, RefreshCw } from "lucide-react";
import { STATUS_CONFIG } from "../utils/objekHelperPenyuratan";
import TemplateForm from "../../../components/templateForm";
import TandaTangan from "../../ManagementUser/components/tandaTangan";
const ItemSelected = React.memo(({inspectedItem, setModalAction}) => {
    console.log(inspectedItem)
    return (
        <div className="bg-white border border-stone-200/90 rounded-3xl p-5 sm:p-6 space-y-5 shadow-xs">
            <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-4">
                <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                        Panel Analisis Berkas Warga
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold text-stone-800 mt-0.5">
                        {inspectedItem.jenis_surat?.nama_surat}
                    </h2>
                    <p className="font-mono text-xs text-stone-500 mt-0.5">
                        {inspectedItem.nomor_pengajuan}
                        {inspectedItem.nomor_surat ? ` • No. Surat: ${inspectedItem.nomor_surat}` : ''}
                    </p>
                </div>
                <span
                    className={`px-3 py-1 rounded-full border text-[11px] font-bold shrink-0 ${(STATUS_CONFIG[inspectedItem.status] || STATUS_CONFIG.Pending).badgeClass
                        }`}
                >
                    {(STATUS_CONFIG[inspectedItem.status] || STATUS_CONFIG.Pending).shortLabel}
                </span>
            </div>

            <div className="p-4 rounded-2xl bg-bg border border-stone-200/70 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    Informasi Kontak &amp; Pengambilan
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="flex items-center gap-2 text-stone-700 font-semibold truncate">
                        <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="truncate">{inspectedItem.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-stone-700 font-semibold">
                        <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>{inspectedItem.no_hp || '-'}</span>
                    </div>
                </div>

                {inspectedItem.hubungan_pemohon !== 'Diri_Sendiri' && (
                    <div className="pt-2 border-t border-stone-200/70 text-xs">
                        <span className="text-[10px] font-bold uppercase text-primary block">
                            Diwakilkan Oleh ({inspectedItem.hubungan_pemohon.replace('_', ' ')}):
                        </span>
                        {inspectedItem.pemohon ? (
                            <p className="font-bold text-stone-800 mt-0.5">
                                {inspectedItem.pemohon.nama_lengkap} — NIK:{' '}
                                <span className="font-mono">{inspectedItem.pemohon.nik}</span>
                            </p>
                        ) : inspectedItem.form_data_json?.nik_perwakilan ? (
                            <>
                                <p className="font-bold text-stone-800 mt-0.5">
                                    NIK: <span className="font-mono">{inspectedItem.form_data_json.nik_perwakilan}</span>
                                </p>
                                <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200/80 text-amber-700 text-[10px] font-bold">
                                    <AlertTriangle className="w-3 h-3 shrink-0" />
                                    Pemohon bukan warga Desa Bonne-Bonne
                                </span>
                            </>
                        ) : (
                            <p className="font-bold text-stone-400 mt-0.5">Data perwakilan tidak tersedia</p>
                        )}
                    </div>
                )}
            </div>

            <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    Data Isian Warga (`form_data_json`)
                </p>
                {(() => {
                    const formData = inspectedItem.form_data_json || {};
                    // nik_perwakilan sudah tampil di bagian "Diwakilkan Oleh"
                    const entries = Object.entries(formData || {}).filter(([key]) => key !== 'nik_perwakilan');
                    if (entries.length === 0) {
                        return (
                            <p className="text-xs text-stone-400 italic p-3 bg-bg rounded-xl border border-stone-200/60">
                                Tidak ada data isian tambahan pada surat ini.
                            </p>
                        );
                    }
                    const ikutPindah = formData.ikut_pindah && typeof formData.ikut_pindah === 'object'
                        ? Object.entries(formData.ikut_pindah)
                        : [];
                    return (
                        <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {entries.filter(([key]) => key !== 'ikut_pindah').map(([key, val]) => (
                                <div
                                    key={key}
                                    className="p-2.5 rounded-xl bg-bg border border-stone-200/70"
                                >
                                    <p className="text-[10px] font-bold uppercase text-stone-400">
                                        {key.replace(/_/g, ' ')}
                                    </p>
                                    <p className="text-xs font-bold text-stone-800 mt-0.5 break-words">
                                        {String(val || '-')}
                                    </p>
                                </div>
                            ))}
                        </div>
                        {ikutPindah.length > 0 && (
                            <div className="space-y-2 pt-1">
                                <p className="text-[10px] font-bold uppercase text-stone-400">
                                    Ikut Pindah ({ikutPindah.length} orang)
                                </p>
                                {ikutPindah.map(([namaPengikut, dataPengikut], idx) => (
                                    <div
                                        key={namaPengikut}
                                        className="p-3 rounded-xl bg-bg border border-stone-200/70 space-y-2"
                                    >
                                        <p className="text-[11px] font-bold text-primary">
                                            Pengikut #{idx + 1}
                                        </p>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            {Object.entries(dataPengikut || {}).map(([key, val]) => (
                                                <div key={key}>
                                                    <p className="text-[10px] font-bold uppercase text-stone-400">
                                                        {key.replace(/_/g, ' ')}
                                                    </p>
                                                    <p className="text-xs font-bold text-stone-800 mt-0.5 break-words">
                                                        {String(val || '-')}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                        </>
                    );
                })()}
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                        Berkas Persyaratan Terunggah
                    </p>
                    <span className="text-[10px] font-bold text-primary">
                        {inspectedItem.dokumen_syarat_json.length} Berkas
                    </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {inspectedItem.dokumen_syarat_json.map((doc, idx) => {
                        return (
                            <div
                                key={doc}
                                onClick={() =>
                                    setModalAction({
                                        type: 'preview_gambar',
                                        title:'Pratinjau Berkas Persyaratan',
                                        body:'Periksa kejelasan dan keabsahan foto dokumen warga sebelum verifikasi',
                                        doc: {url:doc, id:idx+1 },
                                    })
                                }
                                className="p-2.5 rounded-2xl bg-bg hover:bg-primary/5 border border-stone-200/80 hover:border-primary/40 transition flex items-center justify-between gap-2.5 cursor-pointer group"
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <img
                                        src={`/storage/${doc}`}
                                        alt={doc}
                                        className="w-10 h-10 rounded-xl object-cover border border-stone-200 shrink-0"
                                    />
                                    <div className="min-w-0">
                                        <p className="text-xs font-bold text-stone-800 truncate group-hover:text-primary transition">
                                            {`Syarat #${idx + 1}`}
                                        </p>
                                        <p className="text-[10px] text-stone-400 truncate">
                                            Klik untuk perbesar
                                        </p>
                                    </div>
                                </div>
                                <Eye className="w-4 h-4 text-stone-400 group-hover:text-primary shrink-0" />
                            </div>
                        );
                    })}
                </div>
            </div>

            {(inspectedItem.alasan_penolakan ||
                inspectedItem.paraf_at ||
                inspectedItem.signed_at) && (
                    <div className="p-3.5 rounded-2xl bg-bg border border-stone-200/70 space-y-2 text-xs">
                        {inspectedItem.alasan_penolakan && (
                            <div className="text-rose-700 space-y-0.5">
                                <p className="font-bold flex items-center gap-1">
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Alasan Penolakan:
                                </p>
                                <p className="text-rose-600">{inspectedItem.alasan_penolakan}</p>
                            </div>
                        )}
                        {inspectedItem.paraf_at && (
                            <p className="text-stone-600">
                                <span className="font-bold text-stone-800">Diparaf oleh:</span>{' '}
                                {inspectedItem.paraf_user?.role} Bernama {inspectedItem.paraf_user?.nama_operator}
                            </p>
                        )}
                        {inspectedItem.signed_at && (
                            <p className="text-stone-600">
                                <span className="font-bold text-stone-800">Disahkan ({inspectedItem.jenis_pengesahan}):</span>{' '}
                                {inspectedItem.signed_by?.nama_operator || inspectedItem.signer_title} ({inspectedItem.signed_at})
                            </p>
                        )}
                    </div>
                )}
        </div>
    )
})
export default ItemSelected;