import React, { useState } from 'react';
import SubNavKependudukan from '../../../../components/admin/subNavKependudukan';
import SubPageKependudukan from './partials/subPageKependudukan';
import SubPageBansos from './partials/subPageBansos';
import SubPageStunting from './partials/subPageStunting';
import AdminLayout from '../../../../Layouts/adminLayout';
import { Head } from '@inertiajs/react';
export default function KependudukanPage({kependudukan,programs,penerima_bansos, ringkasanBansos, stunting,allKependudukan, allPenerimaBansos}) {
  const [activeTab, setActiveTab] = useState('kependudukan');
  const urlActive = {
    kependudukan : 'Layanan Kependudukan',
    bansos: 'Management Bansos',
    stunting: 'Management Data Gizi Anak'
  }
  console.log(urlActive[activeTab])
  return (
    <div className="min-h-screen">
      <Head title={`${urlActive[activeTab]}`} key={`${urlActive[activeTab]}`} />
      <SubNavKependudukan activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="animate-fadeIn" key={activeTab}>
        {activeTab === 'kependudukan' && <SubPageKependudukan  kependudukan={kependudukan ?? null} allKependudukan={allKependudukan} />}
        {activeTab === 'bansos' && <SubPageBansos programs={programs} penerima_bansos={penerima_bansos} ringkasanBansos={ringkasanBansos} allKependudukan={allKependudukan} allPenerimaBansos={allPenerimaBansos} />}
        {activeTab === 'stunting' && <SubPageStunting stunting={stunting}/>}
      </main>
    </div>
  );
}

KependudukanPage.layout = (e) => <AdminLayout children={e} />