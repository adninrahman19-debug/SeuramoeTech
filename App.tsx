
import React, { useState } from 'react';
import { UserRole, User } from './types';
import Landing from './pages/landing/Landing';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import SuperAdminDashboard from './pages/admin/SuperAdminDashboard';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');

  const loginAs = (role: UserRole) => {
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: role === UserRole.CUSTOMER ? 'Ahmad Syarif' : role === UserRole.STORE_OWNER ? 'Budi Santoso' : 'Admin Utama',
      email: `${role.toLowerCase()}@seuramoe.tech`,
      role: role,
      storeId: role === UserRole.CUSTOMER ? undefined : 'store-123',
      avatar: `https://i.pravatar.cc/150?u=${role}`
    };
    setCurrentUser(mockUser);
    setView('dashboard');
  };

  const logout = () => {
    setCurrentUser(null);
    setView('landing');
  };

  if (view === 'landing') {
    return <Landing onLogin={loginAs} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar user={currentUser} onLogout={logout} />
      <main className="flex-1 container mx-auto px-4 py-8">
        {currentUser?.role === UserRole.CUSTOMER && <CustomerDashboard user={currentUser} />}
        {currentUser?.role === UserRole.STORE_OWNER && <OwnerDashboard user={currentUser} />}
        {currentUser?.role === UserRole.SUPER_ADMIN && <SuperAdminDashboard user={currentUser} />}
        
        {(currentUser?.role === UserRole.STORE_ADMIN || currentUser?.role === UserRole.TECHNICIAN || currentUser?.role === UserRole.MARKETING) && (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 py-20">
            <h2 className="text-2xl font-bold">Mengakses Portal Staf</h2>
            <p>Selamat datang kembali, {currentUser.name}. Dashboard Anda sedang dimuat...</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
