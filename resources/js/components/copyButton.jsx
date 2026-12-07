import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';

// navigator.clipboard hanya ada di HTTPS/localhost; situs yang dibuka lewat IP lokal butuh cara lama
const salinTeks = async text => {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
    }
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    if (!ok) throw new Error('copy gagal');
};

const TAMPILAN = {
    idle: { Icon: Copy, label: 'Salin', className: 'bg-stone-100 hover:bg-primary hover:text-bg text-stone-600' },
    copied: { Icon: Check, label: 'Tersalin', className: 'bg-emerald-500 text-white' },
    failed: { Icon: X, label: 'Gagal, salin manual', className: 'bg-rose-50 text-rose-600' },
};

export default function CopyButton({ text, title = 'Salin' }) {
    const [state, setState] = useState('idle');

    useEffect(() => {
        if (state === 'idle') return;
        const t = setTimeout(() => setState('idle'), 2000);
        return () => clearTimeout(t);
    }, [state]);

    const { Icon, label, className } = TAMPILAN[state];
    return (
        <button
            type="button"
            title={title}
            aria-label={title}
            onClick={() => salinTeks(text).then(() => setState('copied'), () => setState('failed'))}
            className={`p-2.5 rounded-xl active:scale-95 transition cursor-pointer shrink-0 flex items-center gap-1.5 ${className}`}
        >
            <Icon className="w-4 h-4" />
            {/* label "Salin" disembunyikan di layar kecil, tapi hasil salin selalu terlihat */}
            <span className={`text-xs font-bold ${state === 'idle' ? 'hidden sm:inline' : ''}`}>{label}</span>
            <span className="sr-only" aria-live="polite">{state === 'idle' ? '' : label}</span>
        </button>
    );
}
