
import React, { useState } from 'react';
import { User, Product } from '../../types';
import { Search, ShoppingBag, Wrench, History, Star, MessageCircle, ArrowRightLeft } from 'lucide-react';

const CustomerDashboard: React.FC<{ user: User }> = ({ user }) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const featuredProducts: Product[] = [
    { id: '1', name: 'MacBook Pro M3', brand: 'Apple', price: 24999000, stock: 5, category: 'Laptop', description: 'Laptop performa tinggi untuk profesional.', image: 'https://picsum.photos/seed/mac/400/300', storeId: 'store1' },
    { id: '2', name: 'ROG Zephyrus G14', brand: 'ASUS', price: 21500000, stock: 3, category: 'Laptop', description: 'Laptop gaming bertenaga dan portabel.', image: 'https://picsum.photos/seed/rog/400/300', storeId: 'store1' },
  ];

  return (
    <div className="space-y-10">
      <section className="relative rounded-[2rem] overflow-hidden gradient-bg p-12 text-white">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl font-extrabold mb-4">Selamat datang kembali, {user.name.split(' ')[0]}!</h1>
          <p className="text-blue-100 text-lg mb-8">Temukan penawaran teknologi terbaik di seluruh Sumatra.</p>
          <div className="flex bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20">
            <input 
              type="text" 
              placeholder="Cari laptop, aksesoris, atau layanan servis..." 
              className="flex-1 bg-transparent px-4 outline-none text-white placeholder:text-blue-200" 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} 
            />
            <button className="bg-white text-blue-600 p-3 rounded-xl"><Search size={20} /></button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ActionBtn icon={<ShoppingBag />} label="Belanja Produk" color="bg-orange-50 text-orange-600" />
        <ActionBtn icon={<Wrench />} label="Minta Servis" color="bg-blue-50 text-blue-600" />
        <ActionBtn icon={<History />} label="Lacak Pesanan" color="bg-emerald-50 text-emerald-600" />
        <ActionBtn icon={<MessageCircle />} label="Bantuan" color="bg-purple-50 text-purple-600" />
      </div>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-extrabold text-slate-900">Laptop Unggulan</h2>
          <button className="text-blue-600 font-bold hover:underline">Lihat Semua</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProducts.map(p => (
            <div key={p.id} className="bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all p-6 flex gap-6">
              <img src={p.image} alt={p.name} className="w-32 h-32 rounded-2xl object-cover" />
              <div className="flex-1">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="text-slate-500 text-sm mb-4">Rp {p.price.toLocaleString('id-ID')}</p>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold">Detail Produk</button>
                  <button className="p-2 bg-slate-50 rounded-xl text-slate-400 border border-slate-200"><ArrowRightLeft size={16}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const ActionBtn = ({ icon, label, color }: any) => (
  <button className={`flex flex-col items-center gap-3 p-6 rounded-[2rem] ${color} font-bold transition-all hover:scale-105 shadow-sm`}>
    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm">{icon}</div>
    <span className="text-sm">{label}</span>
  </button>
);

export default CustomerDashboard;
