const SkeletonPpid = _ => {
    return (
        <div className="space-y-6 animate-pulse text-stone-800">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 bg-stone-200 rounded-xl shrink-0" />
                        <div className="h-7 w-64 sm:w-80 bg-stone-200 rounded-2xl" />
                    </div>
                    <div className="h-4 w-72 sm:w-96 bg-stone-200/70 rounded-xl ml-9" />
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                    <div className="h-10 w-32 bg-stone-200 rounded-2xl" />
                    <div className="h-10 w-36 bg-stone-200 rounded-2xl" />
                </div>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-stone-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="w-full sm:w-80 h-9 bg-stone-100 rounded-xl" />
                <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto scrollbar-thin">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-7 w-20 bg-stone-100 rounded-xl shrink-0" />
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

                <div className="md:col-span-4 bg-stone-200/70 p-6 rounded-3xl flex flex-col justify-between min-h-[220px]">
                    <div className="flex items-center justify-between">
                        <div className="h-4 w-36 bg-stone-300/80 rounded-lg" />
                        <div className="h-5 w-14 bg-stone-300/80 rounded-full" />
                    </div>

                    <div className="my-4 space-y-2">
                        <div className="h-12 w-28 bg-stone-300 rounded-2xl" />
                        <div className="h-3 w-48 bg-stone-300/80 rounded-lg" />
                    </div>

                    <div className="pt-4 border-t border-stone-300/60 flex items-center justify-between">
                        <div className="h-3 w-32 bg-stone-300/80 rounded-lg" />
                        <div className="h-4 w-12 bg-stone-300 rounded-lg" />
                    </div>
                </div>

                <div className="md:col-span-8 bg-white p-6 rounded-3xl border border-stone-200/80 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-2xl bg-stone-100 shrink-0" />
                        <div className="space-y-1.5">
                            <div className="h-3 w-44 bg-stone-200 rounded-lg" />
                            <div className="h-3 w-32 bg-stone-100 rounded-lg" />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 my-2">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="p-3.5 rounded-2xl bg-stone-50 border border-stone-100 space-y-2">
                                <div className="h-2.5 w-16 bg-stone-200 rounded-md" />
                                <div className="h-6 w-10 bg-stone-200 rounded-lg" />
                                <div className="h-2 w-20 bg-stone-100 rounded-md" />
                            </div>
                        ))}
                    </div>

                    <div className="w-full bg-stone-100 rounded-full h-2" />
                </div>

                <div className="md:col-span-12 space-y-3 pt-2">
                    <div className="h-3 w-64 bg-stone-200 rounded-md px-1" />

                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="bg-white rounded-3xl border border-stone-200/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
                        >
                            <div className="flex items-center gap-3.5 min-w-0">
                                <div className="w-7 h-7 bg-stone-100 rounded-xl shrink-0" />

                                <div className="space-y-2 truncate">
                                    <div className="flex items-center gap-2">
                                        <div className="h-4 w-16 bg-stone-100 rounded-full" />
                                        <div className="h-3 w-20 bg-stone-100 rounded-md" />
                                    </div>
                                    <div className="h-5 w-48 sm:w-64 bg-stone-200 rounded-xl" />
                                </div>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-stone-100">
                                <div className="space-y-1 text-left sm:text-right">
                                    <div className="h-2.5 w-20 bg-stone-100 rounded-md" />
                                    <div className="h-4 w-12 bg-stone-200 rounded-md" />
                                </div>

                                <div className="flex items-center gap-1">
                                    <div className="w-8 h-8 bg-stone-100 rounded-xl" />
                                    <div className="w-8 h-8 bg-stone-100 rounded-xl" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
export default SkeletonPpid;