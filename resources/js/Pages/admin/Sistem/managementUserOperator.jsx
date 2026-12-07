import React, { useState, useDeferredValue } from 'react';
import {
    UserPlus,
    Search,
} from 'lucide-react';
import AdminLayout from '../../../Layouts/adminLayout';
import AddAparaturUser from '../../../features/ManagementUser/components/addAparaturUser';
import TemplateForm from '../../../components/templateForm';
import { AnimatePresence } from 'framer-motion';
import { ROLE_OPTIONS } from '../../../features/ManagementUser/utils/helperManagement';
import SkeletonManagementUser from '../../../features/ManagementUser/components/skeletonManagementUser';
import { Deferred } from '@inertiajs/react';
import RingkasanAkunOperator from '../../../features/ManagementUser/components/ringkasanAkunOperator';
import MatriksUserSistem from '../../../features/ManagementUser/components/matriksUserSistem';
import useFilterUser from '../../../features/ManagementUser/hooks/useFilterUser';
import TableDaftarUser from '../../../features/ManagementUser/components/tableDaftarUser';
export default function ManagementUserOperator({
    users : akun
}) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRole, setSelectedRole] = useState('Semua');
    const [statusFilter, setStatusFilter] = useState('Semua');
    const [showAddUser, setShowAddUser] = useState(false);
    const querySearch = useDeferredValue(searchQuery);
    const filteredUsers = useFilterUser(akun, selectedRole, statusFilter, querySearch);
    return (
        <Deferred data={'users'} fallback={<SkeletonManagementUser />}>
            <div className="min-h-screen bg-bg space-y-6">
                {/* Header Halaman */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Manajemen Hak Akses & Aparatur Desa</h1>
                        <p className="text-xs font-medium text-slate-500 mt-1">
                            Pengelolaan akun pengelola sistem, struktur jabatan perangkat desa, serta pendelegasian tugas via WhatsApp.
                        </p>
                    </div>
                    <button
                        onClick={_ => setShowAddUser(true)}
                        className="inline-flex cursor-pointer items-center gap-2 px-4 py-2.5 rounded-2xl bg-primary text-white font-semibold text-xs shadow-md shadow-primary/20 hover:opacity-95 transition">
                        <UserPlus className="w-4 h-4" />
                        Tambah Aparatur / Operator
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    <RingkasanAkunOperator users={akun} />
                    <MatriksUserSistem selectedRole={selectedRole} setSelectedRole={setSelectedRole} users={akun} />
                    <div className="md:col-span-12 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                            <div>
                                <h2 className="text-base font-bold text-slate-900">Daftar Akun Aparatur Desa</h2>
                                <p className="text-xs text-slate-500">Kelola identitas aparatur, jabatan struktur desa, nomor WhatsApp notifikasi, dan berkas tanda tangan.</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                                <div className="relative flex-1 min-w-[220px]">
                                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Cari Nama, Jabatan, NIP, Username..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-primary transition"
                                    />
                                </div>

                                <div className="flex items-center p-1 bg-slate-100 rounded-xl text-xs font-semibold">
                                    {['Semua', 'Aktif', 'Dibekukan'].map((st) => (
                                        <button
                                            key={st}
                                            onClick={() => setStatusFilter(st)}
                                            className={`px-3 py-1.5 rounded-lg transition ${statusFilter === st ? 'bg-primary text-white shadow-2xs' : 'text-slate-500 hover:text-slate-800'}`}
                                        >
                                            {st}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <TableDaftarUser filteredUsers={filteredUsers} />
                    </div>

                </div>
                <AnimatePresence>
                    {
                        showAddUser && <TemplateForm
                            key={'addUser'}
                            Components={AddAparaturUser}
                            setIsOpenForm={setShowAddUser}
                            title={'Tambah Aparatur Desa Baru'}
                            body={'Isi formulir di bawah ini untuk mendaftarkan akun pengelola sistem dan integrasi notifikasi tugas.'}
                        />
                    }
                </AnimatePresence>
            </div>
        </Deferred>
    );
}

ManagementUserOperator.layout = child => <AdminLayout children={child} />;