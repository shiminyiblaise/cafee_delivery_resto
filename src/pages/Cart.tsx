import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showCheckout, setShowCheckout] = useState(false);

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast({ title: 'Cart is empty', description: 'Add items to cart first', variant: 'destructive' });
      return;
    }
    setShowCheckout(true);
  };

  const confirmCheckout = () => {
    toast({ title: 'Order placed!', description: 'Your order has been confirmed.' });
    clearCart();
    setShowCheckout(false);
    navigate('/orders');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">Cart</h1>
          {cart.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-600 mb-4">Your cart is empty</p>
              <button onClick={() => navigate('/menu')} className="bg-[#1e7e34] text-white px-6 py-2 rounded hover:bg-[#166028]">Browse Menu</button>
            </div>
          ) : (
            <>
              <div className="bg-white rounded-lg shadow overflow-hidden mb-6">
                <table className="w-full">
                  <thead className="bg-[#1e7e34] text-white">
                    <tr>
                      <th className="text-left p-4">Product</th>
                      <th className="text-left p-4">Price</th>
                      <th className="text-left p-4">Quantity</th>
                      <th className="text-left p-4">Total</th>
                      <th className="text-left p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map(item => (
                      <tr key={item.id} className="border-b">
                        <td className="p-4 flex items-center gap-3">
                          <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                          <span className="font-semibold">{item.name}</span>
                        </td>
                        <td className="p-4">₱{item.price}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="p-1 bg-gray-200 rounded hover:bg-gray-300"><Minus size={16} /></button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 bg-gray-200 rounded hover:bg-gray-300"><Plus size={16} /></button>
                          </div>
                        </td>
                        <td className="p-4 font-semibold">₱{item.price * item.quantity}</td>
                        <td className="p-4">
                          <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700"><Trash2 size={20} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xl font-semibold">Total:</span>
                  <span className="text-2xl font-bold text-[#1e7e34]">₱{total}</span>
                </div>
                <button onClick={handleCheckout} className="w-full bg-yellow-500 text-white py-3 rounded font-semibold hover:bg-yellow-600 transition">Checkout ({cart.length})</button>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
      {showCheckout && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Checkout</h2>
            <p className="mb-4">Are you sure you want to checkout all the products in your cart?</p>
            <p className="mb-2">Total: <span className="font-bold">₱{total}</span></p>
            <div className="flex gap-3">
              <button onClick={confirmCheckout} className="flex-1 bg-[#1e7e34] text-white py-2 rounded hover:bg-[#166028]">Confirm</button>
              <button onClick={() => setShowCheckout(false)} className="flex-1 bg-gray-300 py-2 rounded hover:bg-gray-400">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
