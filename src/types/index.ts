// Common types used across the application

export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  type: 'admin' | 'customer';
  phone?: string;
  avatar?: string;
  createdAt?: Date;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  category: 'brew' | 'espresso' | 'snacks';
  image: string;
  stock?: number;
  isAvailable?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  trackingNumber: string;
  customerId: string;
  customerName: string;
  items: CartItem[];
  total: number;
  subtotal: number;
  discount: number;
  status: 'pending' | 'processing' | 'ready' | 'out_for_delivery' | 'completed' | 'canceled';
  paymentMethod: 'cash' | 'gcash' | 'paypal' | 'card';
  deliveryMethod: 'pickup' | 'delivery';
  notes?: string;
  createdAt: Date;
  updatedAt?: Date;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'student' | 'professor' | 'staff';
  loyaltyPoints: number;
  totalOrders: number;
  totalSpent: number;
  avatar?: string;
  createdAt: Date;
}

export interface LoyaltyCard {
  userId: string;
  points: number;
  freeItemsEarned: number;
  lastPurchaseDate?: Date;
}

export type Language = 'en' | 'fr' | 'es';

export type Theme = 'light' | 'dark';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}
