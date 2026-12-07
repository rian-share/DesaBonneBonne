import React from 'react';

export default function SkeletonManagementUser() {
    return (
        <div className="min-h-screen bg-bg space-y-6 animate-pulse">
            {/* 1. Header Halaman Skeleton */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="space-y-2">
                    <div className="h-7 w-80 bg-slate-200 rounded-xl"></div>
                    <div className="h-3.5 w-96 max-w-full bg-slate-200/70 rounded-md"></div>
                </div>
                <div className="h-10 w-52 bg-slate-200 rounded-2xl shrink-0"></div>
            </div>

            {/* 2. BENTO GRID UTAMA */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

                {/* BENTO CARD 1: Stat Ringkasan Akun (Span 4) */}
                <div className="md:col-span-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-slate-200 shrink-0"></div>
                        <div className="space-y-1.5 flex-1">
                            <div className="h-3 w-24 bg-slate-200 rounded-md"></div>
                            <div className="h-6 w-36 bg-slate-200 rounded-lg"></div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 my-2">
                        <div className="p-3.5 rounded-2xl bg-slate-100 border border-slate-200/60 space-y-2">
                            <div className="h-2.5 w-16 bg-slate-200 rounded"></div>
                            <div className="h-7 w-10 bg-slate-200 rounded-lg"></div>
                            <div className="h-2 w-20 bg-slate-200/70 rounded"></div>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-slate-100 border border-slate-200/60 space-y-2">
                            <div className="h-2.5 w-16 bg-slate-200 rounded"></div>
                            <div className="h-7 w-10 bg-slate-200 rounded-lg"></div>
                            <div className="h-2 w-20 bg-slate-200/70 rounded"></div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <div className="h-2.5 w-28 bg-slate-200 rounded"></div>
                            <div className="h-2.5 w-8 bg-slate-200 rounded"></div>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2"></div>
                    </div>
                </div>

                {/* BENTO CARD 2: Matriks Peran / Role ENUM (Span 8) */}
                <div className="md:col-span-8 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-slate-200 shrink-0"></div>
                        <div className="space-y-1.5">
                            <div className="h-3 w-44 bg-slate-200 rounded-md"></div>
                            <div className="h-4 w-56 bg-slate-200 rounded-md"></div>
                        </div>
                    </div>

                    {/* Grid Cards Peran (7 Slot Skeleton) */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                        {[...Array(7)].map((_, i) => (
                            <div key={i} className="p-3 rounded-2xl border border-slate-200/70 bg-slate-50/50 space-y-3">
                                <div className="space-y-1.5">
                                    <div className="h-3 w-20 bg-slate-200 rounded"></div>
                                    <div className="h-2.5 w-16 bg-slate-200/70 rounded"></div>
                                </div>
                                <div className="flex justify-end">
                                    <div className="h-4 w-12 bg-slate-200 rounded-full"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* BENTO CARD 3: Tabel & Filter Operator (Span 12 - Full Width) */}
                <div className="md:col-span-12 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
                    
                    {/* Header Controls Skeleton */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                        <div className="space-y-1.5">
                            <div className="h-4 w-60 bg-slate-200 rounded-md"></div>
                            <div className="h-3 w-96 max-w-full bg-slate-200/70 rounded-md"></div>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="h-9 w-56 bg-slate-100 rounded-xl border border-slate-200/60"></div>
                            <div className="h-9 w-48 bg-slate-100 rounded-xl"></div>
                        </div>
                    </div>

                    {/* Table Skeleton */}
                    <div className="overflow-x-auto scrollbar-thin">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-200/80">
                                    <th className="py-3 px-3"><div className="h-3 w-28 bg-slate-200 rounded"></div></th>
                                    <th className="py-3 px-3"><div className="h-3 w-32 bg-slate-200 rounded"></div></th>
                                    <th className="py-3 px-3"><div className="h-3 w-20 bg-slate-200 rounded"></div></th>
                                    <th className="py-3 px-3"><div className="h-3 w-24 bg-slate-200 rounded"></div></th>
                                    <th className="py-3 px-3"><div className="h-3 w-28 bg-slate-200 rounded"></div></th>
                                    <th className="py-3 px-3"><div className="h-3 w-20 bg-slate-200 rounded"></div></th>
                                    <th className="py-3 px-3 text-right"><div className="h-3 w-10 bg-slate-200 rounded ml-auto"></div></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {[...Array(3)].map((_, i) => (
                                    <tr key={i}>
                                        {/* Avatar & Operator Info */}
                                        <td className="py-3.5 px-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-slate-200 shrink-0"></div>
                                                <div className="space-y-1.5">
                                                    <div className="h-3.5 w-32 bg-slate-200 rounded"></div>
                                                    <div className="h-2.5 w-20 bg-slate-200/70 rounded"></div>
                                                </div>
                                            </div>
                                        </td>
                                        {/* Jabatan & Role */}
                                        <td className="py-3.5 px-3">
                                            <div className="space-y-1.5">
                                                <div className="h-3.5 w-28 bg-slate-200 rounded"></div>
                                                <div className="h-4 w-24 bg-slate-100 rounded-md"></div>
                                            </div>
                                        </td>
                                        {/* NIP */}
                                        <td className="py-3.5 px-3">
                                            <div className="h-3 w-28 bg-slate-200/70 rounded"></div>
                                        </td>
                                        {/* WA & Email */}
                                        <td className="py-3.5 px-3 space-y-1.5">
                                            <div className="h-3 w-24 bg-slate-200 rounded"></div>
                                            <div className="h-2.5 w-32 bg-slate-200/70 rounded"></div>
                                        </td>
                                        {/* TTD */}
                                        <td className="py-3.5 px-3">
                                            <div className="h-6 w-20 bg-slate-100 rounded-lg border border-slate-200/60"></div>
                                        </td>
                                        {/* Status */}
                                        <td className="py-3.5 px-3">
                                            <div className="h-4 w-14 bg-slate-200 rounded-md"></div>
                                        </td>
                                        {/* Action */}
                                        <td className="py-3.5 px-3 text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                <div className="w-7 h-7 rounded-lg bg-slate-100"></div>
                                                <div className="w-7 h-7 rounded-lg bg-slate-100"></div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}