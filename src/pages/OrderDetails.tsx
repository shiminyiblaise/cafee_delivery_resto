import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const OrderDetails: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <button onClick={() => navigate('/orders')} className="flex items-center gap-2 text-[#1e7e34] mb-6 hover:underline">
            <ArrowLeft size={20} />
            Back to Orders
          </button>
          <h1 className="text-3xl font-bold mb-8">Order Details</h1>
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Customer</p>
                <p className="font-semibold">Dennis Llander</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Payment</p>
                <p className="font-semibold">Cash</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Order Tracking Number</p>
                <p className="font-semibold">Y3RZ5L</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Order Status</p>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm font-semibold">Pending</span>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Delivery Method</p>
                <p className="font-semibold">Pick-up</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Order Date</p>
                <p className="font-semibold">August 7, 2025 09:33 PM</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Product Details</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 pb-4 border-b">
                <img src="https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249536897_fcdaa302.jpg" alt="Product" className="w-20 h-20 object-cover rounded" />
                <div className="flex-1">
                  <h3 className="font-semibold">Barista Blend</h3>
                  <p className="text-gray-600">₱129</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Quantity: 1</p>
                  <p className="font-bold">₱129.00</p>
                </div>
              </div>
              <div className="flex items-center gap-4 pb-4 border-b">
                <img src="https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249518909_53a42f51.jpg" alt="Product" className="w-20 h-20 object-cover rounded" />
                <div className="flex-1">
                  <h3 className="font-semibold">Coffee Latte</h3>
                  <p className="text-gray-600">₱55.00</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Quantity: 1</p>
                  <p className="font-bold">₱55.00</p>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Sub Total:</span>
                <span className="font-semibold">₱184.00</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Discount:</span>
                <span className="font-semibold">None</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-[#1e7e34]">
                <span>Total:</span>
                <span>₱184.00</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
