import React, { createContext, useContext, useState, useEffect } from 'react';
import { sanitizeInput } from '@/utils/security';

interface User {
  id: string;
  username: string;
  email: string;
  type: 'admin' | 'customer';
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('cafeUser');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        localStorage.removeItem('cafeUser');
      }
    }
  }, []);

  const login = (username: string, password: string): boolean => {
    const sanitizedUsername = sanitizeInput(username);
    const sanitizedPassword = sanitizeInput(password);
    
    if (sanitizedUsername === 'admin237' && sanitizedPassword === '2468admin') {
      const adminUser = { 
        id: '1', 
        username: sanitizedUsername, 
        email: 'admin@figureeatout.com', 
        type: 'admin' as const, 
        name: 'Admin' 
      };
      setUser(adminUser);
      localStorage.setItem('cafeUser', JSON.stringify(adminUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cafeUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, isAdmin: user?.type === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
