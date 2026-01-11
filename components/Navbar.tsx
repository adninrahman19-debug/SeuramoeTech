
import React from 'react';
import { User, UserRole } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const getRoleLabel = (role: UserRole) => {
    switch(role) {
      case UserRole.SUPER_ADMIN: return 'Admin Utama';
      case UserRole.STORE_OWNER: return 'Pemilik Toko';
      case UserRole.STORE_ADMIN: return 'Admin Toko';
      case UserRole.TECHNICIAN: return 'Teknisi';
      case UserRole.MARKETING: return 'Pemasaran';
      case UserRole.CUSTOMER: return 'Pelanggan';
      default: return role;
    }
  };

  return (
    <nav className="glass sticky top-0 z-50 border-b border-slate-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center text-white font-bold text-xl">S</div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
            SeuramoeTech
          </span>
        </div>

        <div className="flex items-center gap-6">
          {user && (
            <>
              <div className="hidden md:flex items-center gap-4 mr-4">
                <span className="text-sm font-medium text-slate-600"> Gerbang Sumatra </span>
                <span className="h-4 w-px bg-slate-200"></span>
                <span className="text-sm font-semibold text-slate-900">{user.name}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-500 uppercase tracking-wider">
                  {getRoleLabel(user.role)}
                </span>
              </div>
              <button 
                onClick={onLogout}
                className="text-sm font-semibold text-red-500 hover:text-red-600 transition-colors"
              >
                Keluar
              </button>
              <img 
                src={user.avatar} 
                alt="Avatar" 
                className="w-10 h-10 rounded-full ring-2 ring-white shadow-sm border border-slate-200"
              />
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
