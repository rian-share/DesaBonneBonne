const SkeletonKependudukan = () => {
    return (
    <div className="space-y-6 bg-bg mt-2 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between"
          >
            <div className="space-y-2">
              <div className="h-3 w-28 bg-slate-200 rounded" />
              <div className="h-7 w-20 bg-slate-200 rounded" />
              <div className="h-3 w-24 bg-slate-200 rounded" />
            </div>
            <div className="w-12 h-12 bg-slate-200 rounded-xl shrink-0" />
          </div>
        ))}
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm space-y-3">
        <div className="flex justify-between items-center">
          <div className="h-4 w-44 bg-slate-200 rounded" />
          <div className="h-3 w-52 bg-slate-200 rounded" />
        </div>
        <div className="w-full bg-slate-200 rounded-full h-3" />
        <div className="flex gap-4 pt-1">
          <div className="h-3 w-20 bg-slate-200 rounded" />
          <div className="h-3 w-20 bg-slate-200 rounded" />
          <div className="h-3 w-24 bg-slate-200 rounded" />
          <div className="h-3 w-20 bg-slate-200 rounded" />
        </div>
      </div>

      {/* 3. Skeleton Tabel Warga & Toolbar */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Toolbar Top */}
        <div className="border-b border-slate-100 p-4 flex flex-col md:flex-row gap-3 justify-between items-center">
          <div className="flex-1 w-full flex flex-col md:flex-row items-center gap-3">
            {/* Input Search Skeleton */}
            <div className="h-10 w-full md:w-72 bg-slate-200 rounded-lg" />
            {/* Tabs Filter Skeleton */}
            <div className="h-10 w-full md:w-80 bg-slate-200 rounded-lg" />
          </div>
          {/* Action Buttons Skeleton */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <div className="h-9 w-24 bg-slate-200 rounded-lg" />
            <div className="h-9 w-32 bg-slate-200 rounded-lg" />
            <div className="h-9 w-28 bg-slate-200 rounded-lg" />
          </div>
        </div>

        {/* Table Body Skeleton */}
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="p-4"><div className="h-4 w-28 bg-slate-200 rounded" /></th>
                <th className="p-4"><div className="h-4 w-20 bg-slate-200 rounded" /></th>
                <th className="p-4"><div className="h-4 w-10 bg-slate-200 rounded" /></th>
                <th className="p-4"><div className="h-4 w-24 bg-slate-200 rounded" /></th>
                <th className="p-4"><div className="h-4 w-16 bg-slate-200 rounded" /></th>
                <th className="p-4"><div className="h-4 w-24 bg-slate-200 rounded" /></th>
                <th className="p-4 text-center"><div className="h-4 w-12 bg-slate-200 rounded mx-auto" /></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[...Array(5)].map((_, index) => (
                <tr key={index}>
                  <td className="p-4 space-y-1.5">
                    <div className="h-4 w-36 bg-slate-200 rounded" />
                    <div className="h-3 w-28 bg-slate-200 rounded" />
                  </td>
                  <td className="p-4"><div className="h-4 w-32 bg-slate-200 rounded" /></td>
                  <td className="p-4"><div className="h-4 w-8 bg-slate-200 rounded" /></td>
                  <td className="p-4"><div className="h-4 w-36 bg-slate-200 rounded" /></td>
                  <td className="p-4"><div className="h-4 w-16 bg-slate-200 rounded" /></td>
                  <td className="p-4"><div className="h-6 w-24 bg-slate-200 rounded-full" /></td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center items-center gap-2">
                      <div className="w-7 h-7 bg-slate-200 rounded-md" />
                      <div className="w-7 h-7 bg-slate-200 rounded-md" />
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
export default SkeletonKependudukan;