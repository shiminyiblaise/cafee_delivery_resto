import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(username, password)) {
      toast({ title: 'Login successful!', description: 'Welcome back!' });
      navigate('/admin');
    } else {
      toast({ title: 'Login failed', description: 'Invalid credentials', variant: 'destructive' });
    }
  };

  return (
    <div className="min-h-screen bg-[#1e7e34] flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-6">
          <img src="https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249710385_1e166d64.jpg" alt="Logo" className="h-16 w-16 mx-auto rounded-full mb-3" />
          <h1 className="text-2xl font-bold text-gray-800">Figure EAT Out CAFÉ</h1>
        </div>
        <h2 className="text-xl font-semibold text-center mb-2">Login to Your Account</h2>
        <p className="text-gray-600 text-center mb-6">Enter your email & password to login</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Email</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1e7e34]" required />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1e7e34]" required />
          </div>
          <button type="submit" className="w-full bg-[#1e7e34] text-white py-3 rounded font-semibold hover:bg-[#166028] transition">Login</button>
        </form>
        <p className="text-center mt-4 text-gray-600">Don't have account? <button onClick={() => navigate('/')} className="text-[#1e7e34] hover:underline">Create an account</button></p>
        <button onClick={() => navigate('/')} className="w-full mt-4 text-[#1e7e34] hover:underline">Back to <span className="font-semibold">homepage</span></button>
      </div>
    </div>
  );
};
