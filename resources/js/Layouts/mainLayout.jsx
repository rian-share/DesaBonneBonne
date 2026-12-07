import Navbar from "../components/Navbar";
import Footer from '../components/Footer';
import ButtonShowPengajuanSurat from "../features/DragableActionButton/components/buttonShowPengajuanSurat";
import ButtonCariAntrianSurat from "../features/DragableActionButton/components/buttonCariAntrianSurat";
import ButtonBuatPengaduan from "../features/DragableActionButton/components/buttonBuatPengaduan";
import AddPengaduan from "../features/pengaduan/components/addPengaduan";
import { useState } from "react";
import CekStatusPengajuan from "../features/penyuratan/components/cekStatusPengajuan";
import { AnimatePresence } from "framer-motion";
import TemplateForm from "../components/templateForm";
import PilihSurat from "../features/penyuratan/components/pilihSurat";
export default function MainLayout({ children }) {
    const [show, setShow] = useState(false);                                                                                     
    return (
        <div className="min-h-screen">
            <Navbar />
            <main>
                {children}
            </main>
            <Footer />
            <ButtonShowPengajuanSurat action={_ => setShow('pengajuan_surat')} />
            <ButtonCariAntrianSurat action={_ => setShow('cek_surat')}/>
            <ButtonBuatPengaduan action={_ => setShow('pengaduan')}/>
            <AnimatePresence>
                {
                    show === 'pengajuan_surat' && <TemplateForm
                        key={'add-permintaan-surat'}
                        Components={PilihSurat}
                        setIsOpenForm={setShow}
                        title={'Ajukan Layanan Surat'}
                        body={'Pilih jenis surat administrasi desa yang ingin Anda ajukan'}
                    />
                }
                {
                    show === 'cek_surat' && <TemplateForm
                    key={'cek_status_pengajuan_surat'}
                    title={'Cek Status Pengajuan & Pengaduan'}
                    body={'Masukkan nomor pengajuan surat atau nomor tiket pengaduan untuk memantau perkembangannya.'}
                    Components={CekStatusPengajuan}
                    setIsOpenForm={setShow}
                    />
                }
                {
                    show === 'pengaduan' && <TemplateForm
                    key={'buat_pengaduan'}
                    title={'Buat Pengaduan'}
                    body={'Sampaikan keluhan, laporan, atau saran Anda kepada pemerintah desa.'}
                    Components={AddPengaduan}
                    setIsOpenForm={setShow}
                    />
                }
            </AnimatePresence>
        </div>
    );
};