const KartuGrafik = ({ title, subtitle, Icon, children, className = '' }) => (
    <section className={`bg-white rounded-3xl border border-stone-200/80 shadow-xs p-5 sm:p-6 space-y-4 ${className}`}>
        <div className="flex items-start gap-3">
            {Icon && (
                <span className="w-9 h-9 rounded-2xl bg-primary/10 text-primary grid place-items-center shrink-0">
                    <Icon className="w-4 h-4" />
                </span>
            )}
            <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-black text-stone-800 tracking-tight">{title}</h2>
                {subtitle && <p className="text-xs text-stone-500 mt-0.5">{subtitle}</p>}
            </div>
        </div>
        {children}
    </section>
);

export default KartuGrafik;
