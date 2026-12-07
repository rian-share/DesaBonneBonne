const SkeletonBansos = () => {
    return (
    <div className="space-y-6 animate-pulse">
      {/* 1. Strip ringkasan (sama dengan subPageBansos) */}
      <div className="rounded-3xl bg-primary/30 p-5 sm:p-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <div className="hidden sm:block w-14 h-14 rounded-2xl bg-white/40" />
          <div className="space-y-2">
            <div className="h-3 w-48 bg-white/50 rounded" />
            <div className="h-10 w-32 bg-white/50 rounded-lg" />
            <div className="h-3 w-56 bg-white/50 rounded" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-px rounded-2xl bg-white/20 lg:min-w-[26rem] h-[68px]" />
      </div>

      {/* Kartu per program */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="p-5 rounded-3xl bg-white border border-stone-200/80 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5"><div className="h-3 w-32 bg-slate-200 rounded" /><div className="h-3 w-20 bg-slate-200 rounded" /></div>
              <div className="w-12 h-12 bg-slate-200 rounded-xl shrink-0" />
            </div>
            <div className="space-y-1.5"><div className="h-8 w-12 bg-slate-200 rounded" /><div className="h-3 w-28 bg-slate-200 rounded" /></div>
          </div>
        ))}
      </div>

      {/* 2. Skeleton Navigation Tabs */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <div className="flex gap-2">
          <div className="h-9 w-48 bg-slate-200 rounded-xl" />
          <div className="h-9 w-40 bg-slate-200 rounded-xl" />
        </div>
      </div>

      {/* 3. Skeleton Table Card (PenerimaBansosTable / ProgramsTable) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden space-y-4">
        {/* Toolbar Top (Search & Filter) */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3 justify-between items-center">
          <div className="h-10 w-full sm:w-72 bg-slate-200 rounded-xl" />
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <div className="h-10 w-28 bg-slate-200 rounded-xl" />
            <div className="h-10 w-32 bg-slate-200 rounded-xl" />
          </div>
        </div>

        {/* Tabel Data Skeleton */}
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="p-4"><div className="h-4 w-32 bg-slate-200 rounded" /></th>
                <th className="p-4"><div className="h-4 w-24 bg-slate-200 rounded" /></th>
                <th className="p-4"><div className="h-4 w-28 bg-slate-200 rounded" /></th>
                <th className="p-4"><div className="h-4 w-20 bg-slate-200 rounded" /></th>
                <th className="p-4 text-center"><div className="h-4 w-16 bg-slate-200 rounded mx-auto" /></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[...Array(5)].map((_, index) => (
                <tr key={index}>
                  <td className="p-4 space-y-1.5">
                    <div className="h-4 w-40 bg-slate-200 rounded" />
                    <div className="h-3 w-28 bg-slate-200 rounded" />
                  </td>
                  <td className="p-4"><div className="h-4 w-28 bg-slate-200 rounded" /></td>
                  <td className="p-4"><div className="h-6 w-24 bg-slate-200 rounded-full" /></td>
                  <td className="p-4"><div className="h-4 w-24 bg-slate-200 rounded" /></td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center items-center gap-2">
                      <div className="w-8 h-8 bg-slate-200 rounded-lg" />
                      <div className="w-8 h-8 bg-slate-200 rounded-lg" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
export default SkeletonBansos;