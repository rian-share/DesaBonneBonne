import React, { useState, useRef, useEffect } from 'react';
import { usePage } from "@inertiajs/react";
import useFilterInputan from '../hooks/useFilterInputan';
import useAddListings from '../hooks/useAddListings';
import ErrorLabels from '../../../components/errorLabels';
import { Upload, X, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import format from '../../../utils/format';
import LoadingSubmit from '../../../components/loadingSubmit';
const AddListings = ({ setIsOpenForm, value }) => {
    const { kategori = [] } = usePage().props;
    const [isUpdate, setIsUpdate] = useState(false);
    const { data, setData, submit, errors, processing } = useAddListings(setIsOpenForm, value, setIsUpdate);
    const { showJam, showKontak, showHarga } = useFilterInputan(data.kategori_name);
    const [photoPreviews, setPhotoPreviews] = useState(null);
    const scrollToTop = useRef(null);
    useEffect(
        _ => {
            if (value?.id) {
                setData(_ => ({
                    kategori: value.kategori,
                    alamat_lengkap: value.alamat_lengkap,
                    kategori_name: value.kategori_name,
                    deskripsi: value.deskripsi ?? '',
                    jam_operasional: value.jam_operasional ?? '',
                    kontak_pemilik: value.kontak_pemilik ?? '',
                    nama_listing: value.nama_listing,
                    status_aktif: !!value.status_aktif,
                    latitude: value.latitude,
                    longitude: value.longitude,
                    rentang_harga: value.rentang_harga,
                    foto: value.foto
                }))
            }
        }, [value]
    )
    return (
        <form
            onSubmit={e => {
                e.preventDefault();
                scrollToTop.current.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                submit()
            }}
            className="flex flex-col h-full max-h-[85vh] sm:max-h-[90vh] text-slate-800 overflow-hidden"
        >
            <div ref={scrollToTop} className={`p-4 sm:p-6 relative ${processing ? 'overflow-y-hidden' : 'overflow-y-auto'} space-y-4 flex-1 custom-scrollbar`}>
                {processing && <LoadingSubmit />}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                            Kategori (category_id) <span className="text-rose-500">*</span>
                        </label>
                        <select
                            value={data.kategori || ''}
                            className="w-full p-2.5 bg-bg border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:border-primary"
                            onChange={v => {
                                const selectedId = v.target.value;
                                setData('kategori', selectedId);
                                const selectedCat = kategori.find(c => String(c.id) === String(selectedId));
                                if (selectedCat) setData('kategori_name', selectedCat.nama_kategori);
                            }}
                        >
                            <option value="" disabled>-- Pilih Kategori --</option>
                            {kategori.map((c) => (
                                <option key={c.id} value={c.id}>{c.nama_kategori}</option>
                            ))}
                        </select>
                        {(errors.category_id || errors.kategori) && (
                            <ErrorLabels error={errors.category_id || errors.kategori} />
                        )}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                            Nama Listing <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={data.nama_listing || ''}
                            onChange={v => setData('nama_listing', v.target.value)}
                            placeholder="Contoh: Ekowisata Curug Bening / Warung Berkah"
                            className="w-full p-2.5 bg-bg border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-primary"
                        />
                        {errors.nama_listing && <ErrorLabels error={errors.nama_listing} />}
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Deskripsi</label>
                    <textarea
                        rows="3"
                        value={data.deskripsi || ''}
                        onChange={v => setData('deskripsi', v.target.value)}
                        placeholder="Penjelasan singkat mengenai fasilitas, daya tarik, atau produk lokasi..."
                        className="w-full p-2.5 bg-bg border border-slate-200 rounded-xl text-xs sm:text-sm resize-none focus:outline-none focus:border-primary"
                    />
                    {errors.deskripsi && <ErrorLabels error={errors.deskripsi} />}
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Alamat Lengkap <span className="text-rose-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={data.alamat_lengkap || ''}
                        placeholder="Contoh: Jl. Raya Desa No. 45 RT 01/RW 01, Dusun Sukamaju"
                        className="w-full p-2.5 bg-bg border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-primary"
                        onChange={v => setData('alamat_lengkap', v.target.value)}
                    />
                    {errors.alamat_lengkap && <ErrorLabels error={errors.alamat_lengkap} />}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                            Latitude <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="number"
                            step="any"
                            value={data.latitude || ''}
                            onChange={v => setData('latitude', v.target.value)}
                            placeholder="Contoh: -6.595038"
                            className="w-full p-2.5 bg-bg border border-slate-200 rounded-xl text-xs sm:text-sm font-mono focus:outline-none focus:border-primary"
                        />
                        {errors.latitude && <ErrorLabels error={errors.latitude} />}
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                            Longitude <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="number"
                            step="any"
                            value={data.longitude || ''}
                            onChange={v => setData('longitude', v.target.value)}
                            placeholder="Contoh: 106.816635"
                            className="w-full p-2.5 bg-bg border border-slate-200 rounded-xl text-xs sm:text-sm font-mono focus:outline-none focus:border-primary"
                        />
                        {errors.longitude && <ErrorLabels error={errors.longitude} />}
                    </div>
                </div>

                {(showKontak || showJam || showHarga) && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 border-t border-slate-100">
                        {showKontak && (
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Kontak Pemilik (WA)</label>
                                <input
                                    type="text"
                                    value={data.kontak_pemilik || ''}
                                    onChange={v => setData('kontak_pemilik', v.target.value)}
                                    placeholder="Contoh: 6281234567890"
                                    className="w-full p-2.5 bg-bg border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-primary"
                                />
                                {errors.kontak_pemilik && <ErrorLabels error={errors.kontak_pemilik} />}
                            </div>
                        )}
                        {showJam && (
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Jam Operasional</label>
                                <input
                                    type="text"
                                    value={data.jam_operasional || ''}
                                    onChange={v => setData('jam_operasional', v.target.value)}
                                    placeholder="Contoh: 08:00 - 17:00 WITA"
                                    className="w-full p-2.5 bg-bg border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-primary"
                                />
                                {errors.jam_operasional && <ErrorLabels error={errors.jam_operasional} />}
                            </div>
                        )}
                        {showHarga && (
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Rentang Harga</label>
                                <input
                                    type="text"
                                    value={data.rentang_harga || ''}
                                    onChange={v => setData('rentang_harga', v.target.value)}
                                    placeholder="Contoh: Rp 10.000 - Rp 25.000"
                                    className="w-full p-2.5 bg-bg border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-primary"
                                />
                                {errors.rentang_harga && <ErrorLabels error={errors.rentang_harga} />}
                            </div>
                        )}
                    </div>
                )}

                <div className="pt-2 border-t border-slate-100">
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
                        <ImageIcon className="w-4 h-4 text-primary" /> Foto Utama Listing
                    </label>

                    {(photoPreviews || data.foto) ? (
                        <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                            <div className="h-44 sm:h-48 w-full">
                                <img
                                    src={photoPreviews ?? `/storage/${data.foto}`}
                                    alt="Preview Gambar Listing"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setPhotoPreviews('');
                                    setData('foto', null);
                                }}
                                className="absolute top-2.5 right-2.5 px-2.5 py-1.5 bg-rose-600 hover:bg-rose-700 active:scale-95 text-white rounded-xl text-xs font-semibold flex items-center gap-1 shadow-md transition cursor-pointer z-10"
                            >
                                <X className="w-4 h-4" /> Hapus
                            </button>

                            <span className="absolute bottom-2.5 left-2.5 bg-black/60 backdrop-blur-md text-white text-[10px] font-medium px-2 py-0.5 rounded-md">
                                Foto Sampul Utama
                            </span>
                        </div>
                    ) : (
                        <div className="relative border-2 border-dashed border-slate-200 hover:border-primary/50 bg-slate-50/50 hover:bg-slate-50 rounded-2xl p-4 transition-all text-center">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={e => {
                                    const foto = e.target.files?.[0];
                                    if (foto) {
                                        setData('foto', foto);
                                        const url = format.fileToUrl(foto);
                                        setPhotoPreviews(url);
                                    }
                                }}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <div className="flex flex-col items-center justify-center space-y-1">
                                <div className="p-2 bg-primary/10 text-primary rounded-xl">
                                    <Upload className="w-5 h-5" />
                                </div>
                                <p className="text-xs font-semibold text-slate-700">Klik untuk unggah foto lokasi</p>
                                <p className="text-[11px] text-slate-400">Format PNG, JPG, WEBP (Maksimal 1 Gambar)</p>
                            </div>
                        </div>
                    )}

                    {errors.foto && <ErrorLabels error={errors.foto} />}
                </div>

                <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
                    <div>
                        <p className="text-xs font-semibold text-slate-700">Status Publikasi Listing</p>
                        <p className="text-[11px] text-slate-400">Listing yang aktif akan langsung muncul di peta publik desa.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={data.status_aktif}
                            onChange={e => setData('status_aktif', e.target.checked)}
                            className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>

            </div>

            <div className="shrink-0 bg-white border-t border-slate-100 p-4 sm:px-6 py-3 flex justify-end gap-2 shadow-xs z-10">
                <button
                    type="button"
                    onClick={e => {
                        e.stopPropagation();
                        setIsOpenForm && setIsOpenForm(false)
                    }}
                    className="px-4 py-2.5 bg-gray-200 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-300 transition-all cursor-pointer"
                    disabled={processing}
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={processing || !isUpdate}
                    className="px-5 py-2.5 disabled:bg-primary/70 disabled:cursor-not-allowed bg-primary hover:bg-primary/80 text-white rounded-xl text-xs font-medium shadow-sm flex items-center gap-2 transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50"
                >
                    {processing ? 'Menyimpan...' : 'Simpan Listing'}
                </button>
            </div>

        </form>
    );
};

export default AddListings;