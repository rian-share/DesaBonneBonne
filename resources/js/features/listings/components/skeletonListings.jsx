const SkeletonListings = () => {
    return (
        <div className="space-y-6 animate-pulse">

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm">
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-slate-200 rounded-md" />
                        <div className="h-5 w-48 sm:w-56 bg-slate-200 rounded-lg" />
                    </div>
                    <div className="h-3.5 w-64 sm:w-80 bg-slate-100 rounded-md" />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <div className="h-9 w-28 bg-slate-200 rounded-xl" />
                    <div className="h-9 w-32 bg-slate-200 rounded-xl" />
                </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="h-9 w-full sm:w-72 bg-slate-200 rounded-xl" />
                    <div className="h-3.5 w-24 bg-slate-100 rounded-md" />
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1 scrollbar-none">
                    <div className="h-8 w-20 bg-slate-200 rounded-xl shrink-0" />
                    <div className="h-8 w-24 bg-slate-200 rounded-xl shrink-0" />
                    <div className="h-8 w-28 bg-slate-200 rounded-xl shrink-0" />
                    <div className="h-8 w-24 bg-slate-200 rounded-xl shrink-0" />
                    <div className="h-8 w-32 bg-slate-200 rounded-xl shrink-0" />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                <div className="lg:col-span-5 space-y-3">
                    {[1, 2, 3].map((index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-3"
                        >
                            <div className="flex gap-3.5">
                                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-slate-200 shrink-0" />

                                <div className="flex-1 min-w-0 space-y-2 py-0.5">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="h-4 w-36 bg-slate-200 rounded-md" />
                                        <div className="h-4 w-12 bg-slate-200 rounded-full" />
                                    </div>
                                    <div className="h-3 w-full bg-slate-100 rounded-md" />
                                    <div className="h-3 w-4/5 bg-slate-100 rounded-md" />

                                    <div className="flex items-center gap-1 mt-2">
                                        <div className="w-3.5 h-3.5 bg-slate-200 rounded-full shrink-0" />
                                        <div className="h-3 w-32 bg-slate-200 rounded-md" />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
                                <div className="h-3 w-28 bg-slate-200 rounded-md" />
                                <div className="flex items-center gap-1.5">
                                    <div className="h-7 w-7 bg-slate-200 rounded-lg" />
                                    <div className="h-7 w-7 bg-slate-200 rounded-lg" />
                                    <div className="h-7 w-20 bg-slate-200 rounded-lg" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="lg:col-span-7">
                    <div className="bg-slate-200/70 rounded-2xl border border-slate-200/80 h-[500px] lg:h-[600px] w-full flex flex-col items-center justify-center p-6 space-y-3">
                        <div className="w-12 h-12 bg-slate-300 rounded-2xl" />
                        <div className="h-4 w-40 bg-slate-300 rounded-md" />
                        <div className="h-3 w-64 bg-slate-300/60 rounded-md" />
                    </div>
                </div>

            </div>

        </div>
    );
}
export default SkeletonListings