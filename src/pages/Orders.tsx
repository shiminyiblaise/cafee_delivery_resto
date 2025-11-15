import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Search } from 'lucide-react';

export const Orders: React.FC = () => {
  const mockOrders = [
    { id: 'DIDUCR', products: 1, total: 236, status: 'Completed' },
    { id: 'I8AKYY', products: 2, total: 864, status: 'Completed' },
    { id: 'YVEBU8', products: 1, total: 472, status: 'Completed' },
    { id: 'ACOGOB', products: 1, total: 156.80, status: 'Completed' },
    { id: '4EYCUS', products: 2, total: 534.40, status: 'Completed' },
    { id: '0LVIET', products: 2, total: 505.60, status: 'Completed' },
    { id: 'JDCVFQ', products: 1, total: 78.40, status: 'Canceled' },
    { id: 'LFJGEU', products: 1, total: 94.40, status: 'Canceled' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">Order History</h1>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-4 border-b flex justify-between items-center">
              <div className="flex items-center gap-2">
                <select className="border rounded px-3 py-2">
                  <option>10</option>
                  <option>25</option>
                  <option>50</option>
                </select>
                <span className="text-sm text-gray-600">entries per page</span>
              </div>
              <input type="text" placeholder="Search..." className="border rounded px-4 py-2" />
            </div>
            <table className="w-full">
              <thead className="bg-[#1e7e34] text-white">
                <tr>
                  <th className="text-left p-4">Tracking Number</th>
                  <th className="text-left p-4">Total Products</th>
                  <th className="text-left p-4">Total Amount</th>
                  <th className="text-left p-4">Status</th>
                  <th className="text-left p-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map(order => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="p-4 font-semibold">{order.id}</td>
                    <td className="p-4">{order.products}</td>
                    <td className="p-4">₱{order.total}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded text-sm font-semibold ${order.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <button className="bg-cyan-400 text-white p-2 rounded hover:bg-cyan-500">
                        <Search size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-4 border-t flex justify-between items-center">
              <span className="text-sm text-gray-600">Showing 11 to 20 of 23 entries</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 border rounded hover:bg-gray-100">1</button>
                <button className="px-3 py-1 border rounded hover:bg-gray-100">2</button>
                <button className="px-3 py-1 border rounded hover:bg-gray-100">3</button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
