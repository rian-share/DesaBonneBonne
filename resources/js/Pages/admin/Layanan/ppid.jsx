import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Download,
    Search,
    Plus,
    FolderTree,
    Clock,
    BookOpen
} from "lucide-react";
import { Deferred } from "@inertiajs/react";
import AdminLayout from "../../../Layouts/adminLayout";
import addSubKategori from "../../../features/ppid/components/addSubKategori";
import TemplateForm from "../../../components/templateForm";
import SkeletonPpid from "../../../features/ppid/components/skeletonPpid";
import AddDokumenPpid from "../../../features/ppid/components/addDocumentsPpid";
import useFilterDocumentPpid from "../../../features/ppid/hooks/useManagementDocumentPpid";
import CardTable from "../../../features/ppid/components/cardTable";
import MatriksPerbandinganUi from "../../../features/ppid/components/matriksPerbandinganUi";
export default function PpidManagementUi({
    ppid_subKegori = []
}) {
    const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("Semua");
    const [searchTerm, setSearchTerm] = useState("");
    const [showAddSubKategori, setShowAddSubKategori] = useState(false);
    const [showAddDocuments, setShowAddDocuments] = useState(false);
    const data = useFilterDocumentPpid(ppid_subKegori, searchTerm, selectedCategoryFilter)
    return (
        <Deferred fallback={<SkeletonPpid />} data={['ppid_subKegori']} >
            <div className="space-y-6 text-stone-800">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 flex items-center gap-2.5">
                            <FolderTree className="w-7 h-7 text-primary" /> Transparansi Informasi PPID Desa
                        </h1>
                        <p className="text-xs sm:text-sm text-stone-500 mt-1">
                            Kelola sub-kategori dan dokumen publikasi yang di izinkan!
                        </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                        <button
                            onClick={_ => setShowAddSubKategori(true)}
                            className="px-4 py-2.5 bg-white border border-stone-200/80 hover:border-primary/40 text-stone-700 text-xs font-bold rounded-2xl transition flex items-center gap-2 shadow-xs cursor-pointer"
                        >
                            <Plus className="w-4 h-4 text-primary" /> + Sub Kategori
                        </button>
                        <button
                            onClick={_ => setShowAddDocuments(true)}
                            className="px-4 py-2.5 bg-primary text-bg hover:opacity-90 text-xs font-bold rounded-2xl transition flex items-center gap-2 shadow-md cursor-pointer"
                        >
                            <Plus className="w-4 h-4" /> Unggah Dokumen
                        </button>
                    </div>
                </div>

                <div className="bg-white p-3 rounded-2xl border border-stone-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="relative w-full sm:w-80">
                        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                        <input
                            type="text"
                            placeholder="Cari dokumen atau sub kategori..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-xs bg-stone-50 border border-stone-200/60 rounded-xl focus:outline-none focus:border-primary transition"
                        />
                    </div>

                    <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto scrollbar-thin pb-1 sm:pb-0">
                        {["Semua", "Berkala", "Serta Merta", "Setiap Saat"].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategoryFilter(cat)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${selectedCategoryFilter === cat
                                    ? "bg-primary text-bg shadow-xs"
                                    : "bg-stone-100 text-stone-600 hover:bg-stone-200/70"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                        <MatriksPerbandinganUi ppid_subKategori={ppid_subKegori} />
                    <div className="md:col-span-12 space-y-3">
                        <h2 className="text-xs font-bold text-stone-400 uppercase tracking-wider px-1">
                            Daftar Subkategori & Berkas Dokumen PPID
                        </h2>

                        {data.length === 0 ? (
                            <div className="bg-white p-8 rounded-3xl border border-stone-200/80 text-center text-stone-400 text-xs font-medium">
                                Tidak ada sub kategori atau dokumen yang sesuai dengan pencarian.
                            </div>
                        ) : (
                            data.map((sub) => <CardTable
                            key={sub.nama_sub_kategori} 
                            docu={sub.ppid_document}
                            jumlahDocument={sub.ppid_document.length}
                            ppid_subkategori={sub}
                            /> )
                        )}
                    </div>
                </div>
                <AnimatePresence>
                    {
                        showAddSubKategori && <TemplateForm
                            key={'addSubKategori'}
                            setIsOpenForm={setShowAddSubKategori}
                            Components={addSubKategori}
                            title={'Tambah Sub Kategori Informasi PPID'}
                            body={'Isi formulir di bawah ini untuk menambahkan klasifikasi sub kategori baru pada layanan informasi publik PPID.'}
                        />
                    }
                    {
                        showAddDocuments && <TemplateForm
                            key={'addDocuments'}
                            Components={AddDokumenPpid}
                            setIsOpenForm={setShowAddDocuments}
                            title={'Tambah Dokumen PPID Baru'}
                            body={'Unggah dan publikasikan dokumen informasi publik ke dalam kategori PPID desa.'}
                        />
                    }
                </AnimatePresence>
            </div>
        </Deferred>
    );
}

PpidManagementUi.layout = child => <AdminLayout children={child} />;