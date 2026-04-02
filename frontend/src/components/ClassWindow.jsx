import React, { useState } from 'react';
import { Search, MoreVertical, Plus, Camera, Mic, Smile } from 'lucide-react';

const ClassWindow = () => {
  const [selectedClassId, setSelectedClassId] = useState(1);

  const classes = [
    { id: 1, name: 'Kelas Sejarah', desc: 'Sejarah Indonesia demi memperju...' },
    { id: 2, name: 'Kelas System Informasi', desc: 'Sistem informasi yang mengo...' },
    { id: 3, name: 'Kelas Teknik Informatika', desc: 'Teknik informatika merupakan...' },
    { id: 4, name: 'Kelas Bahasa Inggris', desc: 'Hello everyone, today we are...' },
    { id: 5, name: 'Kelas Bahasa Indonesia', desc: 'Banyak sekali suku di Indonesia..' },
    { id: 6, name: 'Kelas Matematika', desc: 'Kita akan mempelajari materi...' },
  ];

  const activeClass = classes.find(c => c.id === selectedClassId);

  return (
    <div className="flex-1 h-full flex bg-white overflow-hidden font-sans">
      {/* --- KOLOM KIRI: DAFTAR KELAS --- */}
      <aside className="w-80 border-r border-gray-100 flex flex-col bg-white">
        <header className="p-6">
          <h1 className="text-4xl font-black text-[#1049DA] italic tracking-tighter mb-6">Class</h1>
        </header>

        <div className="flex-1 overflow-y-auto px-4 space-y-1">
          {classes.map((cls) => (
            <div 
              key={cls.id}
              onClick={() => setSelectedClassId(cls.id)}
              className={`flex items-center p-3 rounded-2xl cursor-pointer transition-all duration-200 ${
                selectedClassId === cls.id 
                  ? 'bg-gray-100 shadow-sm' // GAYA ABU-ABU HALUS (Sesuai keinginanmu)
                  : 'hover:bg-gray-50 bg-transparent'
              }`}
            >
              {/* Avatar Kelas */}
              <div className="w-12 h-12 rounded-full bg-gray-200 mr-3 flex-shrink-0 overflow-hidden border border-gray-50">
                <img 
                  src={`https://ui-avatars.com/api/?name=${cls.name}&background=random&color=fff`} 
                  alt="class-icon" 
                />
              </div>

              {/* Info Singkat Kelas */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold truncate text-gray-800">
                  {cls.name}
                </h3>
                <p className="text-[11px] truncate text-gray-500">
                  {cls.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Nav Mini */}
        <div className="p-6 border-t border-gray-100 grid grid-cols-4 gap-2">
           <div className="flex flex-col items-center text-gray-400 cursor-pointer"><Search size={20} /><span className="text-[10px] font-bold mt-1">Chat</span></div>
           <div className="flex flex-col items-center text-gray-400 cursor-pointer"><Search size={20} /><span className="text-[10px] font-bold mt-1">Video</span></div>
           <div className="flex flex-col items-center text-[#1049DA] cursor-pointer"><Search size={20} /><span className="text-[10px] font-bold mt-1">Class</span></div>
           <div className="flex flex-col items-center text-gray-400 cursor-pointer"><Search size={20} /><span className="text-[10px] font-bold mt-1">Call</span></div>
        </div>
      </aside>

      {/* --- KOLOM KANAN: CHAT WINDOW --- */}
      <main className="flex-1 flex flex-col bg-white">
        <header className="h-20 border-b border-gray-100 flex items-center justify-between px-8">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border border-gray-100">
               <img src={`https://ui-avatars.com/api/?name=${activeClass.name}`} alt="active-class" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-800">{activeClass.name}</h2>
              <p className="text-[11px] text-gray-400 font-medium tracking-tight">Informatika BSI • Active Now</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-gray-400">
             <Search size={20} className="cursor-pointer hover:text-gray-600" />
             <MoreVertical size={20} className="cursor-pointer hover:text-gray-600" />
          </div>
        </header>

        {/* Area Pesan */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-gray-50/30">
          <div className="flex justify-center mb-4">
            <span className="bg-white border border-gray-200 text-gray-400 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">Hari ini</span>
          </div>

          <div className="flex items-start max-w-[75%] animate-in fade-in duration-500">
             <div className="bg-white border border-gray-100 p-5 rounded-2xl rounded-tl-none relative shadow-sm">
                <p className="text-sm text-gray-700 font-medium leading-relaxed">
                  Selamat pagi semuanya. Hari ini kita akan membahas materi tentang {activeClass.name}. Harap disimak dengan baik ya.
                </p>
                <span className="text-[9px] text-gray-400 absolute -bottom-5 left-1 font-bold">07:30 AM</span>
             </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-8 bg-white">
          <div className="flex items-center bg-gray-50 rounded-[22px] px-5 py-3 border border-gray-100">
             <Smile size={20} className="text-gray-400 cursor-pointer" />
             <input 
               type="text" 
               placeholder="Type a message..." 
               className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-medium px-4 outline-none text-gray-600"
             />
             <div className="flex items-center space-x-3">
               <Plus size={20} className="text-gray-400 cursor-pointer" />
               <Camera size={20} className="text-gray-400 cursor-pointer" />
               <div className="h-5 w-[1px] bg-gray-300 mx-1"></div>
               <Mic size={22} className="text-[#1049DA] cursor-pointer" />
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ClassWindow;