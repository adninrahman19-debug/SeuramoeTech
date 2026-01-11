
import React from 'react';
import { UserRole } from '../../types';

interface LandingProps {
  onLogin: (role: UserRole) => void;
}

const Landing: React.FC<LandingProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-white selection:bg-blue-100">
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl accent-gradient flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-blue-200">S</div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900">SeuramoeTech</span>
          </div>
          <div className="flex gap-4">
            <button onClick={() => onLogin(UserRole.CUSTOMER)} className="px-6 py-2.5 rounded-full text-slate-600 font-semibold hover:bg-slate-50 transition-all">Masuk</button>
            <button onClick={() => onLogin(UserRole.STORE_OWNER)} className="px-6 py-2.5 rounded-full accent-gradient text-white font-bold shadow-lg shadow-blue-500/30 hover:scale-105 active:scale-95 transition-all">Mulai Uji Coba</button>
          </div>
        </div>
      </header>

      <section className="pt-40 pb-20 px-6 text-center">
        <div className="container mx-auto max-w-4xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-bold uppercase mb-6">Menghubungkan Ekosistem Teknologi Sumatra</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-8">Gerbang Digital untuk <span className="text-blue-600">Bisnis Teknologi Modern</span></h1>
          <p className="text-xl text-slate-500 mb-12">SeuramoeTech memberdayakan toko laptop di seluruh Aceh dan Sumatra dengan platform SaaS terintegrasi untuk manajemen stok dan layanan servis profesional.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => onLogin(UserRole.SUPER_ADMIN)} className="px-8 py-4 rounded-2xl bg-slate-900 text-white font-bold text-lg hover:bg-slate-800 shadow-xl">Ringkasan Platform</button>
            <button onClick={() => onLogin(UserRole.STORE_OWNER)} className="px-8 py-4 rounded-2xl border-2 border-slate-200 text-slate-700 font-bold text-lg hover:border-blue-400">Bergabung Sebagai Mitra</button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          <FeatureItem title="Manajemen Stok" desc="Pantau inventaris secara real-time untuk laptop, aksesoris, dan suku cadang." />
          <FeatureItem title="Sistem Tiket Servis" desc="Kelola perbaikan perangkat pelanggan dengan pelacakan status yang transparan." />
          <FeatureItem title="Laporan Wilayah" desc="Analisis performa penjualan khusus untuk pasar lokal di Aceh dan Sumatra." />
        </div>
      </section>
    </div>
  );
};

const FeatureItem = ({ title, desc }: { title: string, desc: string }) => (
  <div className="p-8 bg-white rounded-3xl border border-slate-100">
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-slate-500">{desc}</p>
  </div>
);

export default Landing;
