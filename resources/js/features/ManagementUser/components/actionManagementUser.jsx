import { useState } from "react";
import { Edit3, FileSignature, Trash2, KeyRound } from 'lucide-react';
import { AnimatePresence } from "framer-motion";
import TandaTangan from "./tandaTangan";
import TemplateForm from "../../../components/templateForm";
import IsDeleteConfirm from "../../../components/isDeleteConfirms";
import AddAparaturUser from "./addAparaturUser";
import UpdatePassword from "./updatePassword";
const ActionManagementUser = ({ user }) => {
    const [showUpdate, setShowUpdate] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [showTandaTangan, setShowTandaTangan] = useState(false);
    const [showUpdatePassword, setShowUpdatePassword] = useState(false);
    return (
        <div className="flex items-center justify-end gap-1">
            <button
                type="button"
                onClick={() => setShowUpdate(true)}
                title="Edit Data Aparatur"
                className="p-1.5 rounded-lg text-slate-400 hover:text-primary hover:bg-slate-100 transition cursor-pointer"
            >
                <Edit3 className="w-4 h-4" />
            </button>
            <button
                type="button"
                onClick={() => setShowUpdatePassword(true)}
                title="Update Password Aparatur"
                className="p-1.5 rounded-lg text-slate-400 hover:text-primary hover:bg-slate-100 transition cursor-pointer"
            >
                <KeyRound className="w-4 h-4" />
            </button>
            <button
                type="button"
                onClick={() => setShowTandaTangan(true)}
                title="Unggah Tanda Tangan Digital"
                className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition cursor-pointer"
            >
                <FileSignature className="w-4 h-4" />
            </button>
            <button
                type="button"
                onClick={() => setShowDelete(true)}
                title="Hapus Akun Aparatur"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
            >
                <Trash2 className="w-4 h-4" />
            </button>
            <AnimatePresence>
                {
                    showTandaTangan && <TemplateForm
                        key={'TandaTangan'}
                        Components={TandaTangan}
                        setIsOpenForm={setShowTandaTangan}
                        title={'Tanda Tangan Digital'}
                        body={'Goreskan tanda tangan Anda pada area kanvas di bawah ini'}
                        value={user}
                    />
                }

                {
                    showDelete && <IsDeleteConfirm
                        key={'confirms-delete'}
                        dataComponent={['users']}
                        itemName={user.nama_operator}
                        setIsOpenConfirm={setShowDelete}
                        itemId={user.id}
                        title="Anda Yakin Ingin Menghapus User Ini!"
                        url={'admin.hapus.user.aparatur'}
                    />
                }

                {
                    showUpdate && <TemplateForm
                        key={'update-user'}
                        Components={AddAparaturUser}
                        setIsOpenForm={setShowUpdate}
                        title={'Edit Akun Perangkat Desa'}
                        body={'Kelola informasi profil, jabatan, dan hak akses akun dalam Sistem Manajemen Dokumen Desa.'}
                        value={user}
                    />
                }

                {
                    showUpdatePassword && <TemplateForm
                        key={'update-password'}
                        Components={UpdatePassword}
                        setIsOpenForm={setShowUpdatePassword}
                        title={'Reset Kata Sandi Akun Aparatur'}
                        body={'Atur ulang kata sandi akun perangkat desa jika pengguna lupa atau memerlukan kredensial baru.'}
                        value={user}
                    />
                }
            </AnimatePresence>
        </div>
    )
}
export default ActionManagementUser;