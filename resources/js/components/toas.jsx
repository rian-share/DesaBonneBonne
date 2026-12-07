import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CheckCircle2,
    AlertCircle,
    AlertTriangle,
    Flame,
    X
} from 'lucide-react';

const VARIANTS = {
    default: {
        icon: Flame,
        iconClass: 'text-primary',
        borderClass: 'border-stone-200/90',
    },
    success: {
        icon: CheckCircle2,
        iconClass: 'text-emerald-600',
        borderClass: 'border-emerald-200/80',
    },
    error: {
        icon: AlertCircle,
        iconClass: 'text-rose-600',
        borderClass: 'border-rose-200/80',
    },
    warning: {
        icon: AlertTriangle,
        iconClass: 'text-amber-600',
        borderClass: 'border-amber-200/80',
    },
};

export default function Toast({
    show = false,
    message = '',
    type = 'default',
    duration = 4000,
    onClose,
    className = 'top-3 right-4',
}) {
    const variant = VARIANTS[type] || VARIANTS.default;
    const IconComponent = variant.icon;

    useEffect(() => {
        if (!show || !duration) return;

        const timer = setTimeout(() => {
            onClose?.();
        }, duration);

        return () => clearTimeout(timer);
    }, [show, duration, message, onClose]);

    return (
        <AnimatePresence>
            {show && message && (
                <motion.div
                    initial={{ opacity: 0, y: -12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    role="alert"
                    className={`absolute z-50 flex items-center w-full max-w-xs p-3.5 text-stone-700 bg-white rounded-2xl shadow-lg border ${variant.borderClass} ${className}`}
                >
                    <IconComponent className={`w-5 h-5 shrink-0 ${variant.iconClass}`} />

                    <div className="ms-3 text-xs font-medium text-stone-700 border-s border-stone-200 ps-3.5 leading-relaxed">
                        {message}
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="ms-auto flex items-center justify-center text-stone-400 hover:text-stone-700 bg-transparent hover:bg-stone-100 rounded-xl h-8 w-8 shrink-0 transition cursor-pointer focus:outline-none"
                    >
                        <span className="sr-only">Close</span>
                        <X className="w-4 h-4" />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}