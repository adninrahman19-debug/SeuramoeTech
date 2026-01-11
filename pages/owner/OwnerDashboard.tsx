
import React from 'react';
import { User } from '../../types';
import { TrendingUp, Package, Wrench, Users, Settings, LayoutDashboard, Tag, Plus, Download } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const OwnerDashboard: React.FC<{ user: User }> = ({ user }) => {
  const data = [
    { name: 'Sen', pendapatan: 4500000 }, { name: 'Sel', pendapatan: 5200000 }, { name: 'Rab', pendapatan: 3800000 },
    { name: 'Kam', pendapatan: 6500000 }, { name: 'Jum', pendapatan: 7800000 }, { name: 'Sab', pendapatan: 9200000 }, { name: 'Min', pendapatan: 8500000 }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <aside className="lg:col-span-2 space-y-2">
        <NavItem icon={<LayoutDashboard size={20}/>} label="Ringkasan" active />
        <NavItem icon={<Package size={20}/>} label="Stok Barang" />
        <NavItem icon={<Wrench size={20}/>} label="Pusat Servis" />
        <NavItem icon={<Users size={20}/>} label="Karyawan" />
        <NavItem icon={<Settings size={20}/>} label="Pengaturan" />
      </aside>

      <div className="lg:col-span-10 space-y-8">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Manajemen Toko</h1>
            <p className="text-slate-500 font-medium">ID Toko: {user.storeId} • Status Verifikasi: <span className="text-emerald-500">Aktif</span></p>
          </div>
          <div className="flex gap-3">
             <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 font-bold hover:bg-slate-50">
               <Download size={18} /> Ekspor Laporan
             </button>
             <button className="flex items-center gap-2 px-6 py-2 accent-gradient text-white rounded-xl font-bold shadow-lg">
               <Plus size={18} /> Tambah Produk
             </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatBox title="Pendapatan Minggu Ini" value="Rp 45.5M" />
          <StatBox title="Servis Aktif" value="24" />
          <StatBox title="Peringatan Stok" value="5 Item" color="text-red-500" />
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm h-[400px]">
          <h3 className="text-xl font-bold mb-6">Analisis Pendapatan Harian</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip 
                formatter={(value: any) => [`Rp ${value.toLocaleString('id-ID')}`, 'Pendapatan']}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="pendapatan" stroke="#3b82f6" fill="#3b82f620" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active = false }: any) => (
  <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:bg-slate-100'}`}>
    {icon} <span className="text-sm">{label}</span>
  </button>
);

const StatBox = ({ title, value, color = "text-slate-900" }: any) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
    <p className="text-slate-500 text-sm mb-1 font-medium">{title}</p>
    <h4 className={`text-2xl font-extrabold ${color}`}>{value}</h4>
  </div>
);

export default OwnerDashboard;
