import React, { useState } from 'react';
import { Search, MoreVertical, Phone, Video, PhoneIncoming, PhoneOutgoing, PhoneMissed, Plus } from 'lucide-react';

const TelephoneWindow = () => {
  // Data dummy history telepon mirip WhatsApp
  const callHistory = [
    { id: 1, name: 'Dulce Vaccaro', time: '12 Juni 13.00', type: 'outgoing', status: 'answered', avatar: 'DV' },
    { id: 2, name: 'Dulce Vaccaro', time: '12 Juni 12.00', type: 'incoming', status: 'missed', avatar: 'DV' },
    { id: 3, name: 'Madelyn Gouse', time: '11 Juni 11.00', type: 'incoming', status: 'answered', avatar: 'MG' },
    { id: 4, name: 'Kianna Kenter', time: '10 Juni 15.40', type: 'outgoing', status: 'answered', avatar: 'KK' },
    { id: 5, name: 'Mama Titin', time: 'Kemarin', type: 'incoming', status: 'answered', avatar: 'MT' },
    { id: 6, name: 'Fabian & Replan', time: 'Kemarin', type: 'outgoing', status: 'answered', avatar: 'FR' },
  ];

  // Fungsi untuk menampilkan ikon status telepon
  const getStatusIcon = (status, type) => {
    if (status === 'missed') return <PhoneMissed size={14} className="text-red-500" />;
    if (type === 'incoming') return <PhoneIncoming size={14} className="text-green-500" />;
    return <PhoneOutgoing size={14} className="text-[#1049DA]" />;
  };

  return (
    <div className="flex-1 h-full flex bg-white overflow-hidden font-sans">
      
      {/* --- KOLOM KIRI: CALL HISTORY --- */}
      <aside className="w-80 border-r border-gray-100 flex flex-col bg-white">
        <header className="p-6">
          <h1 className="text-4xl font-black text-[#1049DA] italic tracking-tighter mb-6">Telephone</h1>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search name or number" 
              className="w-full bg-gray-100 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-blue-100 outline-none"
            />
          </div>
        </header>

        {/* List History */}
        <div className="flex-1 overflow-y-auto px-4 space-y-1">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-2">Recent</p>
          
          {callHistory.map((call) => (
            <div 
              key={call.id} 
              className="flex items-center p-3 rounded-2xl hover:bg-gray-50 cursor-pointer transition-all group"
            >
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-gray-200 mr-3 flex items-center justify-center text-gray-600 font-bold border border-gray-100 overflow-hidden">
                <img src={`https://ui-avatars.com/api/?name=${call.name}&background=random`} alt="user" />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className={`text-sm font-bold truncate ${call.status === 'missed' ? 'text-red-500' : 'text-gray-800'}`}>
                  {call.name}
                </h3>
                <div className="flex items-center space-x-1 mt-0.5">
                  {getStatusIcon(call.type, call.status)}
                  <span className="text-[11px] text-gray-400 font-medium">{call.time}</span>
                </div>
              </div>

              {/* Icon Call di kanan */}
              <Phone size={18} className="text-[#1049DA] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {/* Floating Button Tambah (Gaya WhatsApp) */}
        <div className="p-4 flex justify-end">
          <button className="bg-[#1049DA] text-white p-3 rounded-2xl shadow-lg shadow-blue-200 hover:scale-105 transition-transform">
            <Plus size={24} />
          </button>
        </div>
      </aside>

      {/* --- KOLOM KANAN: EMPTY STATE / DETAIL --- */}
      <main className="flex-1 flex flex-col items-center justify-center bg-gray-50/30">
        <div className="text-center">
          <div className="w-24 h-24 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-6 mx-auto border border-gray-100">
            <Phone size={40} className="text-[#1049DA]" />
          </div>
          <h2 className="text-5xl font-black text-[#1049DA] italic tracking-tighter mb-2">Telephone</h2>
          <p className="text-gray-400 font-medium">Select a contact to view call details or start a new call.</p>
        </div>
        
        {/* Footer Info gaya WhatsApp Web */}
        <div className="absolute bottom-10 flex items-center text-gray-400 text-[10px] space-x-2">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <p className="font-bold uppercase tracking-widest">End-to-end encrypted</p>
        </div>
      </main>

    </div>
  );
};

export default TelephoneWindow;