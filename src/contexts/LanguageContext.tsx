import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'fr' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    home: 'Home', menu: 'Menu', cart: 'Cart', orders: 'Order History', profile: 'My Profile',
    login: 'Login', logout: 'Sign Out', dashboard: 'Dashboard', products: 'Products',
    customers: 'Customers', events: 'Events', promotions: 'Promotions', inventory: 'Inventory',
    addToCart: 'Add to Cart', checkout: 'Checkout', total: 'Total', quantity: 'Quantity',
  },
  fr: {
    home: 'Accueil', menu: 'Menu', cart: 'Panier', orders: 'Historique', profile: 'Profil',
    login: 'Connexion', logout: 'Déconnexion', dashboard: 'Tableau de bord', products: 'Produits',
    customers: 'Clients', events: 'Événements', promotions: 'Promotions', inventory: 'Inventaire',
    addToCart: 'Ajouter', checkout: 'Commander', total: 'Total', quantity: 'Quantité',
  },
  es: {
    home: 'Inicio', menu: 'Menú', cart: 'Carrito', orders: 'Historial', profile: 'Perfil',
    login: 'Iniciar sesión', logout: 'Cerrar sesión', dashboard: 'Panel', products: 'Productos',
    customers: 'Clientes', events: 'Eventos', promotions: 'Promociones', inventory: 'Inventario',
    addToCart: 'Agregar', checkout: 'Pagar', total: 'Total', quantity: 'Cantidad',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const t = (key: string) => translations[language][key] || key;
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
