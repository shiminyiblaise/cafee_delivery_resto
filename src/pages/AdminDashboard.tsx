import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Package, Users, Calendar, Tag, LogOut, Search } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!isAdmin) {
    navigate('/login');
    return null;
  }

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Walk In Order', icon: ShoppingBag },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'promotions', label: 'Promotions', icon: Tag },
  ];

  const mockOrders = [
    { id: '1', customer: 'Dennis Llander', tracking: 'Y3RZ5L', products: 2, total: 147.20, time: '09:33 PM', status: 'pending' },
    { id: '2', customer: 'Dennis Llander', tracking: 'QRK4IH', products: 2, total: 91.20, time: '09:28 PM', status: 'pending' },
    { id: '3', customer: 'Dennis Llander', tracking: 'UIJWOG', products: 2, total: 126.40, time: '09:27 PM', status: 'pending' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <aside className="w-64 bg-white border-r">
          <nav className="p-4 space-y-2">
            {menuItems.map(item => (
              <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded transition ${activeTab === item.id ? 'bg-[#1e7e34] text-white' : 'hover:bg-gray-100'}`}>
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            ))}
            <button onClick={() => { logout(); navigate('/login'); }} className="w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-gray-100 text-red-600">
              <LogOut size={20} />
              <span>Sign Out</span>
            </button>
          </nav>
        </aside>
        <main className="flex-1 bg-gray-50 p-8">
          {activeTab === 'dashboard' && (
            <>
              <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-600">Orders | Today</h3>
                  </div>
                  <p className="text-4xl font-bold">3</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-600">Revenue | Today</h3>
                  </div>
                  <p className="text-4xl font-bold">₱</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-600">Customers | All Time</h3>
                  </div>
                  <p className="text-4xl font-bold">35</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">Order Status</h2>
                    <input type="text" placeholder="Search..." className="px-4 py-2 border rounded" />
                  </div>
                  <div className="flex gap-4 text-sm">
                    <button className="px-4 py-2 bg-blue-100 text-blue-600 rounded font-semibold">PENDING (3)</button>
                    <button className="px-4 py-2 hover:bg-gray-100 rounded">PROCESSING (0)</button>
                    <button className="px-4 py-2 hover:bg-gray-100 rounded">READY TO PICK UP (0)</button>
                    <button className="px-4 py-2 hover:bg-gray-100 rounded">OUT FOR DELIVERY (0)</button>
                    <button className="px-4 py-2 hover:bg-gray-100 rounded">COMPLETED (0)</button>
                  </div>
                </div>
                <table className="w-full">
                  <thead className="bg-[#1e7e34] text-white">
                    <tr>
                      <th className="text-left p-4">Customer</th>
                      <th className="text-left p-4">Tracking Number</th>
                      <th className="text-left p-4">Total Products</th>
                      <th className="text-left p-4">Total Amount</th>
                      <th className="text-left p-4">Date Ordered</th>
                      <th className="text-left p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockOrders.map(order => (
                      <tr key={order.id} className="border-b hover:bg-gray-50">
                        <td className="p-4">{order.customer}</td>
                        <td className="p-4">{order.tracking}</td>
                        <td className="p-4">{order.products}</td>
                        <td className="p-4">₱{order.total}</td>
                        <td className="p-4">{order.time}</td>
                        <td className="p-4">
                          <button className="bg-cyan-400 text-white p-2 rounded hover:bg-cyan-500"><Search size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          {activeTab === 'products' && (
            <div>
              <h1 className="text-3xl font-bold mb-8">Products Management</h1>
              <p className="text-gray-600">Product management interface coming soon...</p>
            </div>
          )}
          {activeTab === 'customers' && (
            <div>
              <h1 className="text-3xl font-bold mb-8">Customers</h1>
              <p className="text-gray-600">Customer management interface coming soon...</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
