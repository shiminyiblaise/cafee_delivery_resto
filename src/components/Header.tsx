import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { useTheme } from '@/components/theme-provider';
import { Moon, Sun, Globe, ShoppingCart, Menu, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Header: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const { language, setLanguage } = useLanguage();
  const { cart } = useCart();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  const [showLangMenu, setShowLangMenu] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-[#1e7e34] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <img src="https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249710385_1e166d64.jpg" alt="Logo" className="h-10 w-10 rounded-full" />
          <h1 className="text-xl font-bold">Figure EAT Out CAFÉ</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm hidden md:block">{time.toLocaleString()}</div>
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 hover:bg-white/10 rounded">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div className="relative">
            <button onClick={() => setShowLangMenu(!showLangMenu)} className="p-2 hover:bg-white/10 rounded flex items-center gap-1">
              <Globe size={20} /><span className="text-xs uppercase">{language}</span>
            </button>
            {showLangMenu && (
              <div className="absolute right-0 mt-2 bg-white text-gray-800 rounded shadow-lg py-1 w-32">
                {['en', 'fr', 'es'].map(lang => (
                  <button key={lang} onClick={() => { setLanguage(lang as any); setShowLangMenu(false); }} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                    {lang === 'en' ? 'English' : lang === 'fr' ? 'Français' : 'Español'}
                  </button>
                ))}
              </div>
            )}
          </div>
          {!isAdmin && user && (
            <button onClick={() => navigate('/cart')} className="relative p-2 hover:bg-white/10 rounded">
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartCount}</span>}
            </button>
          )}
          {user && (
            <button onClick={() => navigate(isAdmin ? '/admin' : '/profile')} className="p-2 hover:bg-white/10 rounded">
              <User size={20} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
