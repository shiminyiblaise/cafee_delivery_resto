import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useAuth } from '@/contexts/AuthContext';

export const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">My Profile</h1>
          <div className="bg-white rounded-lg shadow p-8">
            <div className="flex items-center gap-6 mb-8">
              <img src="https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249848400_430108b7.jpg" alt="Profile" className="w-24 h-24 rounded-full object-cover" />
              <div>
                <h2 className="text-2xl font-bold">{user?.name || 'Dennis Llander'}</h2>
                <p className="text-gray-600">Student</p>
              </div>
            </div>
            <div className="border-t pt-6">
              <h3 className="text-xl font-semibold mb-4">Loyalty Card</h3>
              <div className="bg-gradient-to-r from-green-100 to-green-50 rounded-lg p-6">
                <div className="flex items-center gap-4 mb-4">
                  <img src="https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249710385_1e166d64.jpg" alt="Logo" className="h-12 w-12 rounded-full" />
                  <h4 className="text-2xl font-bold text-[#1e7e34]">LOYALTY CARD</h4>
                </div>
                <div className="grid grid-cols-5 gap-3 mb-4">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className={`w-12 h-12 rounded-full ${i < 1 ? 'bg-[#1e7e34]' : 'bg-amber-700'} flex items-center justify-center text-white font-bold`}>
                      {i === 9 ? 'Free' : ''}
                    </div>
                  ))}
                </div>
                <p className="text-center text-[#1e7e34] font-semibold">Thank you for being a valued customer.</p>
              </div>
              <div className="mt-6">
                <h4 className="font-semibold mb-2">SIP & SCORE 9-TO-FREE!</h4>
                <p className="text-sm text-gray-600">Promo runs August 01, 2025 to December 25, 2025</p>
                <p className="text-sm text-gray-600 mt-2"><span className="font-semibold">MECHANICS:</span> Buy 9, Get 1 Free! Order any coffee 9 times within the promo period and get 1 free coffee on your next visit.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
