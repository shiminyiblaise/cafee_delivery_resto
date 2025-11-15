import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Menu, ShoppingCart, History, User, Calendar, Tag, LogOut, LayoutDashboard, Package, Users } from 'lucide-react';

export const Sidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAdmin } = useAuth();
  const { t } = useLanguage();

  const customerMenuItems = [
    { path: '/menu', label: t('menu'), icon: Menu },
    { path: '/cart', label: t('cart'), icon: ShoppingCart },
    { path: '/orders', label: t('orders'), icon: History },
    { path: '/profile', label: t('profile'), icon: User },
  ];

  const adminMenuItems = [
    { path: '/admin', label: t('dashboard'), icon: LayoutDashboard },
    { path: '/admin/products', label: t('products'), icon: Package },
    { path: '/admin/customers', label: t('customers'), icon: Users },
    { path: '/admin/events', label: t('events'), icon: Calendar },
    { path: '/admin/promotions', label: t('promotions'), icon: Tag },
  ];

  const menuItems = isAdmin ? adminMenuItems : customerMenuItems;

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose}></div>
      <aside className={`fixed left-0 top-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
        <div className="p-4 border-b">
          <h2 className="font-bold text-lg">{isAdmin ? 'Admin Panel' : 'Menu'}</h2>
        </div>
        <nav className="p-4 space-y-2">
          {menuItems.map(item => (
            <button key={item.path} onClick={() => handleNavigation(item.path)} className={`w-full flex items-center gap-3 px-4 py-3 rounded transition ${location.pathname === item.path ? 'bg-[#1e7e34] text-white' : 'hover:bg-gray-100'}`}>
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
          {user && (
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-gray-100 text-red-600">
              <LogOut size={20} />
              <span>{t('logout')}</span>
            </button>
          )}
        </nav>
      </aside>
    </>
  );
};
