import React from 'react';
import { Search, MoreVertical, Filter } from 'lucide-react'; // <--- PASTIKAN ADA 'Search' DI SINI

const ChatList = () => {
  return (
    <div className="w-[400px] flex-shrink-0 border-r border-gray-100 bg-white h-full flex flex-col">
      {/* Bagian Header Chat */}
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Messages</h2>
          <div className="flex space-x-2">
            <button className="p-2 hover:bg-gray-50 rounded-full text-gray-500">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>

        {/* Input Search yang menyebabkan error tadi */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search chats..." 
            className="w-full bg-gray-50 border-none rounded-xl py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-[#1049DA]/20 outline-none text-sm"
          />
        </div>
      </div>

      {/* Daftar Chat */}
      <div className="flex-1 overflow-y-auto">
        {/* Isi daftar chat kamu di sini */}
        <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50">
           <p className="text-sm text-gray-400 text-center py-10">Area daftar chat...</p>
        </div>
      </div>
    </div>
  );
};

export default ChatList;