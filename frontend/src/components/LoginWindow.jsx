import React, { useState } from 'react';
import { MessageSquare, Lock, Mail, ArrowRight, AlertCircle } from 'lucide-react';

const LoginWindow = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // State untuk pesan error

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // Reset error setiap kali tombol diklik

    // --- PENGATURAN AKUN LOGIN ---
    const validEmail = "khaliq@bsi.ac.id";
    const validPassword = "admin";

    if (email === validEmail && password === validPassword) {
      onLogin(); // Berhasil masuk
    } else {
      // Jika salah, tampilkan pesan error
      setError('Email atau Password yang kamu masukkan salah,!');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#F8F9FD] p-6 font-sans">
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl shadow-blue-100/50 p-10 border border-gray-50 transition-all duration-500">
        
        {/* Logo & Header */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-[#1049DA] rounded-[22px] flex items-center justify-center text-white mb-6 shadow-xl shadow-blue-200">
            <MessageSquare size={32} fill="currentColor" />
          </div>
          <h1 className="text-3xl font-black text-gray-800 tracking-tighter italic">KChatApp</h1>
          <p className="text-gray-400 text-sm font-bold mt-2 uppercase tracking-widest">Informatika Edition</p>
        </div>

        {/* Pesan Error (Muncul hanya jika salah) */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center space-x-3 text-red-600 animate-bounce">
            <AlertCircle size={20} />
            <p className="text-xs font-bold">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
            <div className="relative group">
              <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${error ? 'text-red-400' : 'text-gray-400 group-focus-within:text-[#1049DA]'}`} size={20} />
              <input 
                type="email" 
                placeholder="Masukan Email Anda"
                className={`w-full bg-gray-50 border rounded-2xl py-4 pl-12 pr-4 outline-none transition-all text-sm font-medium ${error ? 'border-red-200 focus:ring-red-50' : 'border-gray-100 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-[#1049DA]'}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Password</label>
            <div className="relative group">
              <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${error ? 'text-red-400' : 'text-gray-400 group-focus-within:text-[#1049DA]'}`} size={20} />
              <input 
                type="password" 
                placeholder="Masukkan password"
                className={`w-full bg-gray-50 border rounded-2xl py-4 pl-12 pr-4 outline-none transition-all text-sm font-medium ${error ? 'border-red-200 focus:ring-red-50' : 'border-gray-100 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-[#1049DA]'}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#1049DA] text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center space-x-2 group"
          >
            <span>Masuk Sekarang</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        {/* Footer Login */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400 font-medium">
            Belum punya akun? <span className="text-[#1049DA] font-bold cursor-pointer hover:underline">Daftar Mahasiswa</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginWindow;