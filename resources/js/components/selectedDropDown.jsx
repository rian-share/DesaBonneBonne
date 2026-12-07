import { AnimatePresence, motion } from "framer-motion";
import { Check, Shield } from "lucide-react";
const SelectedropDown = ({
    showDropDown,
    setValue,
    OPTIONS,
    value,
    Icon = Shield
}) => {
    return (
        <AnimatePresence>
            {showDropDown && (
                <motion.div
                    key="dropdownRole"
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white border border-stone-200/90 rounded-2xl shadow-xl shadow-stone-900/10 p-1.5 space-y-1 max-h-60 overflow-y-auto custom-scrollbar"
                >
                    {OPTIONS.map((item) => {
                        const isSelected = value === item.value;
                        return (
                            <div
                                key={item.value}
                                onClick={_ => {
                                    setValue(item.value);
                                }}
                                className={`w-full p-2.5 rounded-xl transition flex items-center justify-between gap-3 cursor-pointer ${isSelected
                                    ? 'bg-primary/10 border border-stone-200/80'
                                    : 'hover:bg-stone-50'
                                    }`}
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-7 h-7 rounded-lg bg-stone-100 text-stone-600 flex items-center justify-center shrink-0 font-mono text-[10px] font-bold">
                                        {item.icon ?
                                            <item.icon className="w-3.5 h-3.5 text-primary" />
                                            :
                                            <Icon className="w-3.5 h-3.5 text-primary" />
                                        }
                                    </div>
                                    <div className="truncate">
                                        <p className="text-xs font-bold text-stone-800 truncate">
                                            {item.label} <span className="font-mono text-[10px] text-stone-400">({item.value})</span>
                                        </p>
                                        {item.desc &&
                                            <p className="text-[10px] text-stone-400 truncate">
                                                {item.desc}
                                            </p>
                                        }
                                    </div>
                                </div>

                                {isSelected && (
                                    <Check className="w-4 h-4 text-primary shrink-0" />
                                )}
                            </div>
                        );
                    })}
                </motion.div>
            )}
        </AnimatePresence>
    )
}
export default SelectedropDown;