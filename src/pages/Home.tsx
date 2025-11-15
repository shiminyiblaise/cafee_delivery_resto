import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative h-[600px] bg-cover bg-center" style={{ backgroundImage: 'url(https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249774368_54b14ea8.jpg)' }}>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex items-center">
            <div className="text-white max-w-2xl">
              <p className="text-sm uppercase tracking-wide mb-2">NOW YOU CAN FEEL THE ENERGY</p>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Start your day with a Coffee</h1>
              <button onClick={() => navigate('/menu')} className="bg-white text-gray-800 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">BUY NOW</button>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img src="https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249831342_3c0ac4fe.jpg" alt="Coffee Making" className="rounded-lg shadow-lg" />
              </div>
              <div>
                <p className="text-sm text-[#1e7e34] uppercase tracking-wide mb-2">LIVE COFFEE MAKING PROCESS</p>
                <h2 className="text-4xl font-bold mb-4">We Telecast our Coffee Making Live</h2>
                <p className="text-gray-700 mb-4">We are here to listen from you deliver excellence</p>
                <p className="text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};
