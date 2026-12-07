import { ChevronDown, Check, Filter } from 'lucide-react';
import { AnimatePresence, easeInOut, motion } from 'framer-motion'
const CostomeFilterPenerimaProgram = ({
    isOpenSelect,
    setIsOpenSelect,
    selectedFilter = 'semua',
    setSelectedFilter,
    programs = [],
    handlerFilter
}) => {
    const selectedProgram = programs.find((p) => String(p.nama_program) === String(selectedFilter));
    const labelTerpilih = selectedFilter === 'semua' || !selectedProgram
        ? 'Semua Program Bansos'
        : `${selectedProgram.nama_program} (${selectedProgram.tahun})`;
    return (
        <div className="relative w-full sm:w-auto inline-block text-left">
            <button
                type="button"
                onClick={_ => setIsOpenSelect(!isOpenSelect)}
                className="w-full sm:w-auto min-w-[220px] px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 flex items-center justify-between gap-3 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary hover:border-slate-300 transition-all cursor-pointer shadow-sm"
            >
                <div className="flex items-center gap-2 truncate">
                    <Filter className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="truncate">{labelTerpilih}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                    {selectedFilter !== 'semua' && (
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    )}
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpenSelect ? 'text-primary' : 'rotate-90'}`} />
                </div>
            </button>
            <AnimatePresence>
                {isOpenSelect && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ y: -10, opacity: 0 }}
                        transition={{ ease: easeInOut, duration: .25 }}
                        key={'selected-filter'} className="absolute left-0 sm:left-auto right-0 sm:right-auto mt-1.5 w-full sm:w-64 bg-white border border-slate-100 rounded-xl shadow-xl shadow-slate-200/50 p-1.5 z-50 max-h-60 overflow-y-auto scrollbar-thin space-y-0.5">

                        <button
                            type="button"
                            disabled= {String(selectedFilter) === 'semua' ? true : false}
                            onClick={ e => {
                                e.preventDefault();
                                setSelectedFilter('semua');
                                handlerFilter('');
                            }}
                            className={`w-full px-3 py-2 rounded-lg text-sm disabled:cursor-not-allowed font-medium flex items-center justify-between transition-colors cursor-pointer ${selectedFilter === 'semua'
                                ? 'bg-primary/10 text-primary font-semibold'
                                : 'text-slate-700 hover:bg-slate-50'
                                }`}
                        >
                            <span>Semua Program Bansos</span>
                            {selectedFilter === 'semua' && <Check className="w-4 h-4 text-primary" />}
                        </button>

                        {programs.map((prog) => {
                            const isSelected = String(selectedFilter) === String(prog.nama_program);
                            return (
                                <button
                                    key={prog.nama_program}
                                    type="button"
                                    onClick={ e =>{ 
                                        e.preventDefault()
                                        setSelectedFilter(prog.nama_program)
                                        handlerFilter(prog.id) 
                                    }}
                                    className={`w-full px-3 py-2 rounded-lg text-sm font-medium flex items-center justify-between transition-colors cursor-pointer text-left ${isSelected
                                        ? 'bg-primary/10 text-primary font-semibold'
                                        : 'text-slate-700 hover:bg-slate-50'
                                        }`}
                                >
                                    <span className="truncate">
                                        {prog.nama_program} <span className="text-xs opacity-75">({prog.tahun})</span>
                                    </span>
                                    {isSelected && <Check className="w-4 h-4 text-primary shrink-0 ml-2" />}
                                </button>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
export default CostomeFilterPenerimaProgram;