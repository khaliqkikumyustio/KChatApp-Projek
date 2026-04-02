import React from 'react';
import { Sparkles, Edit2, Copy, Smile, Image, Camera, Mic, MoreVertical } from 'lucide-react';

const AIChatWindow = () => {
  return (
    <div className="flex-1 h-full flex bg-[#F8F9FD] overflow-hidden">
      {/* --- KOLOM KIRI: HISTORY --- */}
      <aside className="w-80 bg-white border-r border-gray-100 flex flex-col p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-[#1049DA]">History</h2>
          <Edit2 className="text-gray-400 cursor-pointer" size={18} />
        </div>
        
        <div className="space-y-3 flex-1 overflow-y-auto pr-1 -mr-1">
          {/* Item History */}
          <div className="bg-blue-50 text-[#1049DA] p-4 rounded-xl text-sm font-semibold cursor-pointer border border-blue-100 shadow-sm">
            Kapan Indonesia Merdeka
          </div>
          <div className="text-gray-600 p-4 rounded-xl text-sm font-medium cursor-pointer hover:bg-gray-50 transition-colors">
            Mata uang jepang apa
          </div>
          <div className="text-gray-600 p-4 rounded-xl text-sm font-medium cursor-pointer hover:bg-gray-50 transition-colors">
            Tutorial Tailwind v4
          </div>
        </div>
      </aside>

      {/* --- KOLOM KANAN: CHAT AREA --- */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header Minimalis */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8">
          <div className="flex items-center space-x-3">
             <div className="bg-blue-100 p-2.5 rounded-xl text-[#1049DA]">
                <Sparkles size={20} fill="currentColor" />
             </div>
             <h1 className="text-xl font-extrabold text-gray-800">K-Chat AI Assistant</h1>
          </div>
          <MoreVertical size={20} className="text-gray-400 cursor-pointer" />
        </header>

        {/* Area Percakapan */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {/* Pesan User */}
          <div className="flex flex-col items-start max-w-[80%]">
             <h3 className="text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider pl-1">Kamu</h3>
             <p className="text-sm text-gray-700 bg-white p-5 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 leading-relaxed font-medium">
               Tolong jelaskan sejarah kemerdekaan Indonesia secara singkat.
             </p>
          </div>

          {/* --- RESPON AI MINIMALIS (Tanpa Foto) --- */}
          <div className="flex flex-col items-start max-w-[80%]">
             {/* Hanya Teks Judul */}
             <h3 className="text-base font-bold text-[#1049DA] mb-2.5 pl-1">K-Chat AI</h3>
             
             {/* Kotak Pesan Biru */}
             <div className="bg-[#1049DA] text-white p-6 rounded-2xl rounded-tl-none shadow-lg shadow-blue-100 leading-relaxed w-full">
               <p className="text-sm font-medium">
                 Republik Indonesia dimulai dengan masuknya Sekutu yang kempris diboncengi oleh Belanda dalam hal ini Nederlandsch Indië Civiele Administratie ke berbagai wilayah Indonesia setelah kekalahan Jepang, dan diakhiri dengan penyerahan kedaulatan kepada Indonesia pada tanggal 27 Desember 1949.
               </p>
               
               {/* Tombol Copy ala image_11.png */}
               <button className="flex items-center text-blue-100 hover:text-white mt-4 text-xs font-bold bg-white/10 px-4 py-2 rounded-lg transition-colors">
                  <Copy size={14} className="mr-2" /> Salin Teks
               </button>
             </div>
          </div>
        </div>

        {/* --- INPUT BOX BAWAH ala image_10.png --- */}
        <div className="p-8 bg-white border-t border-gray-100">
          <div className="flex items-center bg-gray-100/70 border border-gray-100 rounded-[28px] px-6 py-4 transition-all focus-within:ring-2 focus-within:ring-[#1049DA]/20 focus-within:bg-white">
             <input 
               type="text" 
               placeholder="Masukan Perintah..." 
               className="flex-1 bg-transparent border-none focus:ring-0 text-base font-medium outline-none pr-4 text-gray-700 placeholder:text-gray-400"
             />
             
             {/* Grup Ikon Media (Pojok Kanan) */}
             <div className="flex items-center space-x-4 text-gray-400">
               <Smile size={24} className="cursor-pointer hover:text-gray-600" />
               <Image size={24} className="cursor-pointer hover:text-gray-600" />
               <Camera size={24} className="cursor-pointer hover:text-gray-600" />
               <Mic size={24} className="text-[#1049DA] cursor-pointer hover:text-blue-700" />
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIChatWindow;