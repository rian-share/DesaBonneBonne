import React from "react";
import { Layers, Search } from "lucide-react";
import { iconMarker } from '../../../utils/maps';
import { useState } from "react";
import { requestFilter } from '../../../services/request';
import InputSearchCostome from "../../../components/inputSearchCostome";
const SearchKategori = React.memo(({ categori, setLoading }) => {
    const [selectedCategory, setSelectedCategory] = useState('Semua');
    const [search, setSearch] = useState('');
    return (<div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <form onSubmit={e => {
                e.preventDefault();
                requestFilter(['listings', 'kategori'],
                    search,
                    _ => setLoading(true),
                    _ => setLoading(false))
            }} className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <InputSearchCostome
                    data={search}
                    setData={e => setSearch(e.target.value)}
                    clearData={_ => setSearch('')}
                    placeholder="Cari Listing Yang Ingin Anda Cari"
                />
            </form>
            <span className="text-xs text-slate-400 font-medium">Total Kategori: {categori?.length}</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1 scrollbar-none">
            <button
                onClick={() => {
                    setSelectedCategory('Semua')
                    requestFilter(['listings', 'kategori'], null, _ => setLoading(true), _ => setLoading(false));
                }}
                className={`px-3.5 py-1.5 disabled:cursor-not-allowed rounded-xl text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 border ${selectedCategory === 'Semua'
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-bg text-slate-600  border-slate-200 hover:bg-slate-100'
                    }`}
                disabled={selectedCategory === 'Semua'}
            >
                <Layers className="w-3.5 h-3.5" /> Semua
            </button>
            {categori.length > 0 && categori.map((cat) => {
                const Icon = iconMarker.find(v => v.id === cat.icon_marker).icon;
                return (
                    <button
                        key={cat.id}
                        onClick={() => {
                            setSelectedCategory(cat.nama_kategori)
                            requestFilter(['listings', 'kategori'], cat.id, _ => setLoading(true), _ => setLoading(false));
                        }}
                        className={`px-3.5 py-1.5 disabled:cursor-not-allowed rounded-xl text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 border ${selectedCategory === cat.nama_kategori
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'bg-bg text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                        disabled={selectedCategory === cat.nama_kategori}
                    >
                        <Icon className="w-3.5 h-3.5" /> {cat.nama_kategori}
                    </button>
                )
            })}
        </div>
    </div>)
})
export default SearchKategori;