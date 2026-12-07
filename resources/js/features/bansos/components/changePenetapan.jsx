import { useState } from "react"
import {
    Check, X, Pencil, UserCheck, LoaderCircle, CheckCircle2,
    ThumbsDown, Undo2, Settings2,
} from 'lucide-react'
import changePenetapan from '../services/changePenetapan';
import { motion, AnimatePresence, easeInOut,  } from "framer-motion";


const ChangePenetapanUi = ({ item, id }) => {
    const [loadingPenetapan, setLoadingPenetapan] = useState(false);
    const [openEditPenetapan, setOpenEditPenetapan] = useState(false)
    const handleLoadingPenetapanBefore = _ => setLoadingPenetapan(true)
    const handleLoadingPenetapanSuccess = _ => {
        setLoadingPenetapan(false)
        setOpenEditPenetapan(false)
    }

    const SettingPenetapan = ({ penetapan, id }) => {
        const aksiPenetapan = [
            {
                penetapan: 'Usulan',
                Icon: Undo2,
                style: 'p-1.5 bg-bg-amber-50 text-amber-700 bg-amber-50 border-amber-700 hover:bg-amber-100 rounded-lg transition-colors text-xs flex flex-col items-center cursor-pointer'
            },
            {
                penetapan: 'DiTolak',
                Icon: X,
                style: 'p-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200/60 rounded-lg text-xs font-medium flex-col flex items-center transition-colors cursor-pointer'
            },
            {
                penetapan: 'Layak',
                Icon: UserCheck,
                style: 'bg-blue-50 text-blue-700 flex flex-col rounded-lg p-1.5 hover:bg-blue-100 text-xs font-medium justify-center transition-colors cursor-pointer items-center border border-blue-200/60'
            },
            {
                penetapan: 'Terdaftar',
                Icon: CheckCircle2,
                style: 'bg-emerald-50 text-emerald-600 flex flex-col rounded-lg p-1.5 hover:bg-emerald-100 text-xs font-medium justify-center transition-colors cursor-pointer items-center border border-blue-200/60'
            }
        ]
        const element = aksiPenetapan
            .filter((cur) => {
                if (penetapan === cur.penetapan) return false;
                if (penetapan === 'Terdaftar' && cur.penetapan === 'Usulan') return false;
                if (penetapan === 'Layak' && cur.penetapan === 'Usulan') return false;
                if (penetapan === 'Usulan' && cur.penetapan === 'Terdaftar') return false
                return true;
            })
            .map((cur) => {
                const IconComponent = cur.Icon;

                return (
                    <button
                        key={cur.penetapan}
                        className={cur.style}
                        onClick={() => changePenetapan(cur.penetapan, id, handleLoadingPenetapanBefore, handleLoadingPenetapanSuccess)}
                    >
                        <IconComponent className="w-3.5 h-3.5" />
                        <span>{cur.penetapan}</span>
                    </button>
                );
            });
        return (
            <motion.div key={'edit_penetapan'}
                initial={{ scale: 0.2, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ ease: easeInOut, duration: 0.25 }}
                exit={{ scale: 0.1, opacity: 0 }}
                className="absolute flex py-1 px-2 flex-col gap-1 bg-white rounded-lg right-0 left-0">
                {element}
                <button onClick={_ => setOpenEditPenetapan(false)} className="bg-primary/20 text-primary rounded-lg py-0.5 cursor-pointer font-medium">Close</button>
            </motion.div>
        )
    }

    switch (item.status_penerima) {
        case 'Usulan':
            return (
                <div className="flex items-center justify-center gap-1.5">
                    <button onClick={_ => changePenetapan('Layak', id, handleLoadingPenetapanBefore, handleLoadingPenetapanSuccess)} title="Verifikasi Ke Layak" className="px-2.5 py-1.5 bg-amber-50 text-amber-700 hover:bg-amber-100 border border-blue-200/60 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer">
                        <span>Usulan</span>
                    </button>
                    <button onClick={_ => setOpenEditPenetapan(true)} title="Edit Usulan" className="p-1.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer">
                        <Settings2 className="w-3.5 h-3.5" />
                    </button>
                    <AnimatePresence>
                        {
                            openEditPenetapan
                            &&
                            <SettingPenetapan id={id} penetapan={'Usulan'} />
                        }
                    </AnimatePresence>
                </div>
            );
        case 'Layak':
            return (
                <div>
                    {loadingPenetapan ? <div className='flex items-center justify-center gap-1.5'> <LoaderCircle className='w-3.5 h-3.5 text-gray-400 animate-spin' /></div> : (
                        <div className='flex relative items-center justify-center gap-1.5'>
                            <button onClick={_ => changePenetapan('Terdaftar', id, handleLoadingPenetapanBefore, handleLoadingPenetapanSuccess)} title="Tetapkan Terdaftar" className="px-2.5 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200/60 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors">
                                <UserCheck className="w-3.5 h-3.5" />
                                <span>Layak</span>
                            </button>
                            <button onClick={_ => setOpenEditPenetapan(true)} title="Edit Usulan" className="p-1.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer">
                                <Settings2 className="w-3.5 h-3.5" />
                            </button>
                            <AnimatePresence>
                                {
                                    openEditPenetapan
                                    &&
                                    <SettingPenetapan id={id} penetapan={'Layak'} />
                                }
                            </AnimatePresence>
                        </div>
                    )
                    }
                </div>
            );
        case 'DiTolak':
            return (
                <div>
                    {loadingPenetapan ? <div className='flex items-center justify-center gap-1.5'> <LoaderCircle className='w-3.5 h-3.5 text-gray-400 animate-spin' /></div> :
                        <div className="flex items-center justify-center gap-1.5">
                            <button title="Tetapkan Terdaftar" className="px-2.5 py-1.5 bg-rose-50 text-rose-700 border border-emerald-200/60 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors">
                                <ThumbsDown className="w-3.5 h-3.5" />
                                <span>DiTolak</span>
                            </button>
                            <button onClick={_ => setOpenEditPenetapan(true)} title="Edit Usulan" className="p-1.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer">
                                <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <AnimatePresence >
                                {openEditPenetapan && <SettingPenetapan penetapan={'DiTolak'} id={id} />}
                            </AnimatePresence>
                        </div>
                    }
                </div>
            );
        case 'Terdaftar':
            return (
                <div>
                    {
                        loadingPenetapan ? <div className='flex items-center justify-center gap-1.5'> <LoaderCircle className='w-3.5 h-3.5 text-gray-400 animate-spin' /></div> :
                            <div className="flex items-center justify-center gap-1.5">
                                <span className="text-xs text-emerald-600 font-medium px-2.5 py-1 bg-emerald-50 rounded-lg border border-emerald-200/60 flex items-center gap-1">
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Terdaftar
                                </span>
                                <button onClick={_ => setOpenEditPenetapan(true)} className="p-1.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer">
                                    <Settings2 className="w-3.5 h-3.5" />
                                </button>
                                <AnimatePresence >
                                    {openEditPenetapan && <SettingPenetapan penetapan={'Terdaftar'} id={id} />}
                                </AnimatePresence>
                            </div>
                    }
                </div>
            );
        default:
            return null;
    }
}
export default ChangePenetapanUi