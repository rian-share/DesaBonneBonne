import { CreditCard, User, MapPin, UserPlus } from 'lucide-react';
import useAddPenduduk from '../hooks/addPenduduk';
import LoadingSubmit from '../../../components/loadingSubmit';
import { useEffect, useState, useRef } from 'react';
const TambahKependudukan = ({ setIsModalOpen, value }) => {
    const [isUpdate, setIsUpdate] = useState(false);
    const { submitData, data, setData, errors, processing } = useAddPenduduk(setIsModalOpen, value, setIsUpdate);
    const scrollRef = useRef(null)
    useEffect(() => {
        value?.id && setData(_ => ({
            nik:value?.nik || '',
            agama:value?.agama || '',
            alamat:value?.alamat || '',
            jenis_kelamin:value?.jenis_kelamin || '',
            nama_lengkap:value?.nama_lengkap || '',
            no_kk:value?.no_kk || '',
            pekerjaan:value?.pekerjaan || '',
            status_mutasi:value?.status_mutasi || '',
            status_penduduk:value?.status_penduduk || '',
            status_pernikahan:value?.status_pernikahan || '',
            rt_rw:value?.rt_rw,
            tanggal_lahir:value?.tanggal_lahir,
            tempat_lahir:value?.tempat_lahir,
            dusun:value.dusun
        }))
    }, [value])
    return (<form onSubmit={e => {
        e.target.scroll({
            top:0,
            behavior:'smooth'
        })
        e.preventDefault();
        submitData()
    }}
        className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 custom-scrollbar text-slate-800"
    >
        <div  className='relative '>
            {processing && <LoadingSubmit />}
            <div className="bg-slate-50/70 border border-slate-200/60 p-4 rounded-2xl space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <CreditCard className="w-4 h-4 text-primary" />
                    <span>1. Dokumen Identitas</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                            NIK <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="text"
                            maxLength={16}
                            placeholder="16 Digit NIK sesuai KTP"
                            className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-mono placeholder:font-sans placeholder:text-slate-400 text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                            required
                            value={data.nik}
                            onChange={e => setData('nik', e.target.value)}
                        />
                        {errors?.nik && <p className="text-red-500 text-xs mt-0.5">{errors?.nik}</p>}
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                            No. Kartu Keluarga (KK) <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="text"
                            maxLength={16}
                            placeholder="16 Digit Nomor KK"
                            className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-mono placeholder:font-sans placeholder:text-slate-400 text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                            required
                            value={data.no_kk}
                            onChange={e => setData('no_kk', e.target.value)}
                        />
                        {errors?.no_kk && <p className="text-red-500 text-xs mt-0.5">{errors?.no_kk}</p>}
                    </div>
                </div>
            </div>

            {/* Group 2: Biodata Diri */}
            <div className="bg-slate-50/70 border border-slate-200/60 p-4 rounded-2xl space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <User className="w-4 h-4 text-primary" />
                    <span>2. Biodata Diri</span>
                </div>

                <div className="space-y-3">
                    <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                            Nama Lengkap <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Masukkan nama lengkap tanpa gelar"
                            className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                            required
                            value={data.nama_lengkap}
                            onChange={e => setData('nama_lengkap', e.target.value)}
                        />
                        {errors?.nama_lengkap && <p className="text-red-500 text-xs mt-0.5">{errors?.nama_lengkap}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1.5">
                                Jenis Kelamin <span className="text-rose-500">*</span>
                            </label>
                            <select
                                value={data.jenis_kelamin}
                                onChange={e => setData('jenis_kelamin', e.target.value)}
                                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" required>
                                <option value="">Pilih Jenis Kelamin</option>
                                <option value="L" className='checked:bg-primary text-primary checked:text-white'>Laki-laki (L)</option>
                                <option value="P" className='checked:bg-primary text-primary checked:text-white'>Perempuan (P)</option>
                            </select>
                            {errors?.jenis_kelamin && <p className="text-red-500 text-xs mt-0.5">{errors?.jenis_kelamin}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1.5">
                                Agama <span className="text-rose-500">*</span>
                            </label>
                            <select
                                value={data.agama}
                                onChange={e => setData('agama', e.target.value)}
                                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" required>
                                <option value="">Pilih Agama</option>
                                <option value="Islam" className='checked:bg-primary text-primary checked:text-white'>Islam</option>
                                <option value="Kristen" className='checked:bg-primary text-primary checked:text-white'>Kristen Protestan</option>
                                <option value="Katolik" className='checked:bg-primary text-primary checked:text-white'>Katolik</option>
                                <option value="Hindu" className='checked:bg-primary text-primary checked:text-white'>Hindu</option>
                                <option value="Buddha" className='checked:bg-primary text-primary checked:text-white'>Buddha</option>
                                <option value="Khonghucu" className='checked:bg-primary text-primary checked:text-white'>Khonghucu</option>
                                <option value="Lainnya" className='checked:bg-primary text-primary checked:text-white'>Lainnya</option>
                            </select>
                            {errors?.agama && <p className="text-red-500 text-xs mt-0.5">{errors?.agama}</p>}
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1.5">
                                Status Pernikahan <span className="text-rose-500">*</span>
                            </label>
                            <select
                                value={data.status_pernikahan}
                                onChange={e => setData('status_pernikahan', e.target.value)}
                                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" required>
                                <option value="">Pilih Status Pernikahan</option>
                                <option value="Belum Menikah" className='checked:bg-primary text-primary checked:text-white'>Belum Menikah</option>
                                <option value="Menikah" className='checked:bg-primary text-primary checked:text-white'>Menikah</option>
                                <option value="Cerai Mati" className='checked:bg-primary text-primary checked:text-white'>Cerai Mati</option>
                                <option value="Cerai Hidup" className='checked:bg-primary text-primary checked:text-white'>Cerai Hidup</option>
                            </select>
                            {errors?.status_pernikahan && <p className="text-red-500 text-xs mt-0.5">{errors?.status_pernikahan}</p>}
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1.5">
                                Pilih Dusun <span className="text-rose-500">*</span>
                            </label>
                            <select
                                value={data.dusun}
                                onChange={e => setData('dusun', e.target.value)}
                                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" required>
                                <option value="">Pilih Asal Dusun</option>
                                <option value="Bonne-Bonne" className='checked:bg-primary text-primary checked:text-white'>Bonne-Bonne</option>
                                <option value="Massanra" className='checked:bg-primary text-primary checked:text-white'>Massanra</option>
                                <option value="Pullipe" className='checked:bg-primary text-primary checked:text-white'>Pullipe</option>
                                <option value="Lampa" className='checked:bg-primary text-primary checked:text-white'>Lampa</option>
                            </select>
                            {errors?.dusun&& <p className="text-red-500 text-xs mt-0.5">{errors?.dusun}</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1.5">
                                Tempat Lahir <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Kota / Kabupaten Lahir"
                                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                                required
                                value={data.tempat_lahir}
                                onChange={e => setData('tempat_lahir', e.target.value)}
                            />
                            {errors?.tempat_lahir && <p className="text-red-500 text-xs mt-0.5">{errors?.tempat_lahir}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1.5">
                                Tanggal Lahir <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="date"
                                className="w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer accent-primary px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                                required
                                value={data.tanggal_lahir}
                                onChange={e => setData('tanggal_lahir', e.target.value)}
                            />
                            {errors?.tanggal_lahir && <p className="text-red-500 text-xs mt-0.5">{errors?.tanggal_lahir}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                            Pekerjaan
                        </label>
                        <input
                            type="text"
                            placeholder="Contoh: Wiraswasta, Petani, PNS, Ibu Rumah Tangga"
                            className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                            value={data.pekerjaan}
                            onChange={e => setData('pekerjaan', e.target.value)}
                        />
                        {errors?.pekerjaan && <p className="text-red-500 text-xs mt-0.5">{errors?.pekerjaan}</p>}
                    </div>
                </div>
            </div>

            <div className="bg-slate-50/70 border border-slate-200/60 p-4 rounded-2xl space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>3. Domisili & Status Kependudukan</span>
                </div>

                <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1.5">
                                RT / RW <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="001/002"
                                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                                required
                                value={data.rt_rw}
                                onChange={e => setData('rt_rw', e.target.value)}
                            />
                            {errors?.rt_rw && <p className="text-red-500 text-xs mt-0.5">{errors?.rt_rw}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1.5">
                                Status Penduduk
                            </label>
                            <select
                                value={data.status_penduduk}
                                onChange={e => setData('status_penduduk', e.target.value)}
                                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all">
                                <option value="Tetap">Tetap</option>
                                <option value="Sementara">Sementara</option>
                            </select>
                            {errors?.status_penduduk && <p className="text-red-500 text-xs mt-0.5">{errors?.status_penduduk}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1.5">
                                Status Keberadaan
                            </label>
                            <select
                                value={data.status_mutasi}
                                onChange={e => setData('status_mutasi', e.target.value)}
                                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all">
                                <option value="Ada">Ada / Tetap</option>
                                <option value="Datang">Datang (Pendatang)</option>
                                <option value="Pindah">Pindah</option>
                                <option value="Meninggal">Meninggal</option>
                            </select>
                            {errors?.status_mutasi && <p className="text-red-500 text-xs mt-0.5">{errors?.status_mutasi}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                            Alamat Lengkap (Dusun/Jalan/No. Rumah) <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                            value={data.alamat}
                            onChange={e => setData('alamat', e.target.value)}
                            rows={2}
                            placeholder="Ketik alamat domisili lengkap di desa..."
                            className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 text-slate-800 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all resize-none"
                            required
                        />
                    </div>
                </div>
            </div>
        </div>
        {/* Footer Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
            <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all cursor-pointer"
            >
                Batal
            </button>
            <button
                disabled={isUpdate || processing}
                type="submit"
                className="disabled:bg-primary/30 disabled:cursor-not-allowed px-5 py-2.5 bg-primary hover:bg-primary/70 text-white rounded-xl text-xs font-medium shadow-sm flex items-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
            >
                <UserPlus className="w-4 h-4 text-white" />
                <span>Simpan Data Warga</span>
            </button>
        </div>
    </form>)
}

export default TambahKependudukan;