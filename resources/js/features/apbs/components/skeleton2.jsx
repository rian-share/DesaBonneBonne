const SkeletonDua = _ => {
    return (
        <div className="space-y-6 animate-pulse">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

                <div className="md:col-span-4 p-6 rounded-3xl bg-slate-200/90 flex flex-col justify-between min-h-[200px] relative overflow-hidden">
                    <div className="flex items-center justify-between">
                        <div className="h-4 w-36 bg-slate-300 rounded-md" />
                        <div className="h-5 w-16 bg-slate-300 rounded-full" />
                    </div>

                    <div className="my-5 space-y-2">
                        <div className="h-8 w-48 bg-slate-300 rounded-lg" />
                        <div className="h-3.5 w-40 bg-slate-300 rounded-md" />
                    </div>

                    <div className="pt-4 border-t border-slate-300/60 flex items-center justify-between">
                        <div className="h-3.5 w-36 bg-slate-300 rounded-md" />
                        <div className="h-3.5 w-10 bg-slate-300 rounded-md" />
                    </div>
                </div>

                <div className="md:col-span-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col justify-between min-h-[200px]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-2xl bg-slate-200" />
                            <div className="h-3.5 w-24 bg-slate-200 rounded-md" />
                        </div>
                        <div className="w-7 h-7 bg-slate-200 rounded-xl" />
                    </div>

                    <div className="my-4 space-y-2">
                        <div className="h-7 w-44 bg-slate-200 rounded-lg" />
                        <div className="h-3.5 w-36 bg-slate-200 rounded-md" />
                    </div>

                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-slate-200 h-full rounded-full w-full" />
                    </div>
                </div>

                <div className="md:col-span-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col justify-between min-h-[200px]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-2xl bg-slate-200" />
                            <div className="h-3.5 w-24 bg-slate-200 rounded-md" />
                        </div>
                        <div className="w-7 h-7 bg-slate-200 rounded-xl" />
                    </div>

                    <div className="my-4 space-y-2">
                        <div className="h-7 w-44 bg-slate-200 rounded-lg" />
                        <div className="h-3.5 w-48 bg-slate-200 rounded-md" />
                    </div>

                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-slate-200 h-full rounded-full w-2/3" />
                    </div>
                </div>

            </div>

            <div className="bg-white p-3.5 sm:p-4 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl overflow-x-auto scrollbar-thin">
                    <div className="h-8 w-20 bg-slate-200 rounded-xl" />
                    <div className="h-8 w-24 bg-slate-200 rounded-xl" />
                    <div className="h-8 w-20 bg-slate-200 rounded-xl" />
                    <div className="h-8 w-24 bg-slate-200 rounded-xl" />
                </div>

                <div className="h-10 w-full md:w-80 bg-slate-200 rounded-2xl" />
            </div>

            <div className="space-y-4">
                {[1, 2, 3].map((groupIndex) => (
                    <div key={groupIndex} className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
                        <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                                <div className="w-7 h-7 rounded-xl bg-slate-200 shrink-0 mt-0.5 sm:mt-0" />
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <div className="h-4 w-20 bg-slate-200 rounded-full" />
                                        <div className="h-3.5 w-16 bg-slate-200 rounded-md" />
                                    </div>
                                    <div className="h-5 w-48 sm:w-72 bg-slate-200 rounded-lg" />
                                </div>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0 pl-9 sm:pl-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                                <div className="space-y-1 text-left sm:text-right">
                                    <div className="h-3 w-20 bg-slate-200 rounded-md sm:ml-auto" />
                                    <div className="h-5 w-32 bg-slate-200 rounded-lg" />
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="w-8 h-8 rounded-xl bg-slate-200" />
                                    <div className="w-8 h-8 rounded-xl bg-slate-200" />
                                </div>
                            </div>
                        </div>

                        {groupIndex === 1 && (
                            <div className="bg-slate-50/50 border-t border-slate-100 p-4 sm:p-5">
                                <div className="rounded-2xl border border-slate-200/60 bg-white p-4 space-y-3">
                                    <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
                                        <div className="h-3.5 w-36 bg-slate-200 rounded-md" />
                                        <div className="h-3.5 w-24 bg-slate-200 rounded-md" />
                                        <div className="h-3.5 w-28 bg-slate-200 rounded-md" />
                                        <div className="h-3.5 w-12 bg-slate-200 rounded-md" />
                                    </div>
                                    {[1, 2].map((row) => (
                                        <div key={row} className="flex justify-between items-center py-2">
                                            <div className="h-4 w-44 bg-slate-200 rounded-md" />
                                            <div className="h-4 w-28 bg-slate-200 rounded-md" />
                                            <div className="h-5 w-24 bg-slate-200 rounded-full" />
                                            <div className="flex items-center gap-1">
                                                <div className="w-7 h-7 bg-slate-200 rounded-lg" />
                                                <div className="w-7 h-7 bg-slate-200 rounded-lg" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

        </div>
    )
}
export default SkeletonDua;