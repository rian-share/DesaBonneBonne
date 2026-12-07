import { X, Search } from 'lucide-react'
const InputSearchCostome = ({ data, setData, clearData, placeholder = 'Cari NIK / Nama Kepala Keluarga...' }) => {
    return (<div>
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
            type="search"
            value={data}
            onChange={setData}
            placeholder={placeholder}
            className="w-full pl-10 [&::-webkit-search-cancel-button]:appearance-none pr-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        />
        {data &&
            <button
                type="button"
                onClick={clearData}
                className="absolute top-1/2 -translate-y-1/2 right-3 text-slate-400 hover:text-primary transition-colors cursor-pointer"
            >
                <X className='w-4 h-4' />
            </button>
        }
    </div>)
}
export default InputSearchCostome;