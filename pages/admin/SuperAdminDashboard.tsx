
import React from 'react';
import { User } from '../../types';
import { Globe, Store, Activity, Server, AlertCircle } from 'lucide-react';

const SuperAdminDashboard: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Pusat Kendali Global</h1>
          <p className="text-emerald-500 font-bold">Kesehatan Sistem: Optimal</p>
        </div>
        <button className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800"><AlertCircle /></button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlobalMetric icon={<Store />} label="Toko Terdaftar" value="142" />
        <GlobalMetric icon={<Globe />} label="Cakupan Kota" value="12" />
        <GlobalMetric icon={<Activity />} label="Total GMV Platform" value="Rp 2.4B" />
        <GlobalMetric icon={<Server />} label="Sesi Aktif" value="1.842" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-slate-900">Verifikasi Toko Menunggu</h2>
          <div className="space-y-4">
            {['Meulaboh Tech Store', 'Sabang Computer Hub', 'Lhokseumawe Digital'].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-blue-200 transition-all group">
                <div>
                  <span className="font-bold text-slate-900 block">{s}</span>
                  <span className="text-xs text-slate-500">Dokumen Lengkap • Menunggu Review Utama</span>
                </div>
                <button className="px-5 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-blue-600 transition-all">Tinjau Dokumen</button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 shadow-xl">
          <h2 className="text-xl font-bold mb-6">Status Server Regional</h2>
          <div className="space-y-6">
            <HealthIndicator label="Node Banda Aceh" status="Aktif" color="bg-emerald-500" />
            <HealthIndicator label="Node Medan Hub" status="Aktif" color="bg-emerald-500" />
            <HealthIndicator label="API Gateway" status="Stabil" color="bg-emerald-500" />
            <HealthIndicator label="Layanan AI (Gemini)" status="Aktif" color="bg-emerald-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

const GlobalMetric = ({ icon, label, value }: any) => (
  <div className="bg-white p-8 rounded-3xl border border-slate-100 flex items-center gap-6 shadow-sm">
    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">{icon}</div>
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{label}</p>
      <h4 className="text-2xl font-black text-slate-900">{value}</h4>
    </div>
  </div>
);

const HealthIndicator = ({ label, status, color }: any) => (
  <div className="flex justify-between items-center">
    <span className="text-slate-400 text-sm">{label}</span>
    <div className="flex items-center gap-2">
      <span className="text-xs font-bold uppercase">{status}</span>
      <div className={`w-2 h-2 rounded-full ${color}`}></div>
    </div>
  </div>
);

export default SuperAdminDashboard;
