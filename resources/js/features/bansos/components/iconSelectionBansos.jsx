import { div } from 'framer-motion/client';
import {
    HandCoins,
    HardHat,
    Sprout,
    HeartHandshake,
    ShoppingBag,
    Package,
    HeartPulse,
    Gift
} from 'lucide-react';
const IconSelectionBansos = ({bansos}) => {
    switch (bansos) {
        case 'BLT':
            return (
                <div className='p-3 bg-cyan-50 text-cyan-600 rounded-xl shrink-0'>
                    < HandCoins />
                </div >)
        case 'PTKD':
            return (
                <div className='p-3 bg-amber-50 text-amber-600 rounded-xl shrink-0'>
                    <HardHat />
                </div>)
        case 'Ketahanan Pangan Desa':
            return (<div className='p-3 bg-lime-50 text-lime-600 rounded-xl shrink-0'>
                <Sprout />
            </div>)
        case 'PKH':
            return (<div className='p-3 bg-indigo-50 text-indigo-600 rounded-xl shrink-0'>
                <HeartHandshake />
            </div>)
        case 'BPNT':
            return (<div className='p-3 bg-orange-50 text-orange-600 rounded-xl shrink-0'>
                <ShoppingBag />
            </div>)
        case 'Bantuan Pangan Beras':
            return (<div className='p-3 bg-yellow-50 text-yellow-700 rounded-xl shrink-0'>
                <Package />
            </div>)
        case 'BPJS':
            return (<div className='p-3 bg-rose-50 text-rose-600 rounded-xl shrink-0'>
                <HeartPulse />
            </div>)
        default:
            return (<div className='p-3 bg-slate-100 text-slate-600 rounded-xl shrink-0'>
                <Gift />
            </div>)

    }
}
export default IconSelectionBansos