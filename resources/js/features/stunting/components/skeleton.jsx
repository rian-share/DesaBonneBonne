import React from 'react';

const SkeletonStunting = ({ rowCount = 10 }) => {
  return (
    <div className="space-y-6">
      {/* 1. Skeleton Ringkasan Kartu Statistik */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between animate-pulse"
          >
            <div className="space-y-2">
              <div className="h-3 w-28 bg-slate-200 rounded"></div>
              <div className="h-7 w-12 bg-slate-200 rounded"></div>
              <div className="h-3 w-32 bg-slate-100 rounded"></div>
            </div>
            <div className="w-12 h-12 bg-slate-100 rounded-xl"></div>
          </div>
        ))}
      </div>

      {/* 2. Skeleton Container Tabel & Filter Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        
        {/* Filter & Action Header */}
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-3 justify-between items-center animate-pulse">
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto flex-1">
            {/* Search Bar Placeholder */}
            <div className="h-9 w-full sm:w-64 bg-slate-100 rounded-lg"></div>
            {/* Tabs Filter Placeholder */}
            <div className="h-9 w-72 bg-slate-100 rounded-lg"></div>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            {/* Export Button Placeholder */}
            <div className="h-9 w-24 bg-slate-100 rounded-lg"></div>
            {/* Action Button Placeholder */}
            <div className="h-9 w-36 bg-slate-200 rounded-lg"></div>
          </div>
        </div>

        {/* Tabel Skeleton (9 Kolom Lengkap Header & Body) */}
        <div className="overflow-x-auto scrollbar-thin rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm text-slate-600">
            {/* Header Tabel dalam bentuk Skeleton */}
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="animate-pulse">
                <th className="p-4">
                  <div className="h-4 w-28 bg-slate-200 rounded"></div>
                </th>
                <th className="p-4">
                  <div className="h-4 w-24 bg-slate-200 rounded"></div>
                </th>
                <th className="p-4">
                  <div className="h-4 w-24 bg-slate-200 rounded"></div>
                </th>
                <th className="p-4">
                  <div className="h-4 w-24 bg-slate-200 rounded"></div>
                </th>
                <th className="p-4">
                  <div className="h-4 w-28 bg-slate-200 rounded"></div>
                </th>
                <th className="p-4">
                  <div className="h-4 w-24 bg-slate-200 rounded"></div>
                </th>
                <th className="p-4 text-center">
                  <div className="h-4 w-20 bg-slate-200 rounded mx-auto"></div>
                </th>
                <th className="p-4 text-center">
                  <div className="h-4 w-16 bg-slate-200 rounded mx-auto"></div>
                </th>
                <th className="p-4 text-center">
                  <div className="h-4 w-12 bg-slate-200 rounded mx-auto"></div>
                </th>
              </tr>
            </thead>

            {/* Body Tabel Skeleton */}
            <tbody className="divide-y divide-slate-100">
              {[...Array(rowCount)].map((_, index) => (
                <tr key={index} className="animate-pulse">
                  {/* Identitas Balita */}
                  <td className="p-4">
                    <div className="h-4 w-32 bg-slate-200 rounded mb-2"></div>
                    <div className="h-3 w-24 bg-slate-100 rounded"></div>
                  </td>

                  {/* Tanggal & Usia */}
                  <td className="p-4 whitespace-nowrap">
                    <div className="h-4 w-20 bg-slate-200 rounded mb-2"></div>
                    <div className="h-3 w-14 bg-slate-100 rounded"></div>
                  </td>

                  {/* Antropometri */}
                  <td className="p-4 whitespace-nowrap">
                    <div className="space-y-1.5">
                      <div className="h-3.5 w-16 bg-slate-200 rounded"></div>
                      <div className="h-3.5 w-16 bg-slate-200 rounded"></div>
                      <div className="h-3 w-20 bg-slate-100 rounded"></div>
                    </div>
                  </td>

                  {/* Nilai Z-Score */}
                  <td className="p-4 whitespace-nowrap">
                    <div className="space-y-1.5 w-24">
                      <div className="h-5 w-full bg-slate-100 rounded"></div>
                      <div className="h-5 w-full bg-slate-100 rounded"></div>
                    </div>
                  </td>

                  {/* Status Stunting */}
                  <td className="p-4 whitespace-nowrap">
                    <div className="h-6 w-28 bg-slate-200 rounded-full"></div>
                  </td>

                  {/* Status Gizi */}
                  <td className="p-4 whitespace-nowrap">
                    <div className="h-6 w-24 bg-slate-200 rounded-full"></div>
                  </td>

                  {/* Status PMT */}
                  <td className="p-4 text-center whitespace-nowrap">
                    <div className="h-6 w-28 bg-slate-200 rounded-full mx-auto"></div>
                  </td>

                  {/* Catatan */}
                  <td className="p-4 text-center whitespace-nowrap">
                    <div className="h-7 w-7 bg-slate-200 rounded-lg mx-auto"></div>
                  </td>

                  {/* Kolom Aksi (Sunting & Hapus) */}
                  <td className="p-4 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-1.5">
                      <div className="h-7 w-7 bg-slate-200 rounded-lg"></div>
                      <div className="h-7 w-7 bg-slate-200 rounded-lg"></div>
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
};

export default SkeletonStunting;