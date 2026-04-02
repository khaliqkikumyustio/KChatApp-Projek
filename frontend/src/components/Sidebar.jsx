import React from 'react';
import { 
  MessageSquare, 
  Video, 
  Sparkles, 
  Presentation, 
  Phone, 
  Settings, 
  LogOut 
} from 'lucide-react';

// Tambahkan onLogout ke dalam props
const Sidebar = ({ activeTab, setActiveTab, onLogout }) => {
  return (
    <div className="w-20 lg:w-64 bg-gray-50 h-full border-r border-gray-100 flex flex-col justify-between py-6 transition-all duration-300">
      
      {/* --- BAGIAN ATAS: LOGO & NAVIGASI UTAMA --- */}
      <div className="flex flex-col items-center lg:items-start px-4 space-y-8">
        
        {/* Logo KChatApp */}
        <div className="w-12 h-12 bg-[#1049DA] rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-blue-200">
          <MessageSquare size={28} fill="currentColor" />
        </div>

        <nav className="w-full space-y-2">
          {/* Menu Chat */}
          <button 
            onClick={() => setActiveTab('chat')} 
            className={`w-full flex flex-col lg:flex-row items-center lg:space-x-4 p-3 rounded-xl transition-all duration-200 ${
              activeTab === 'chat' 
              ? 'bg-white shadow-sm text-[#1049DA]' 
              : 'text-gray-400 hover:bg-gray-100'
            }`}
          >
            <MessageSquare size={22} fill={activeTab === 'chat' ? 'currentColor' : 'none'} />
            <span className="text-[10px] lg:text-sm font-bold mt-1 lg:mt-0 uppercase lg:capitalize tracking-wider">Chat</span>
          </button>

          {/* Menu Video */}
          <button 
            onClick={() => setActiveTab('video')} 
            className={`w-full flex flex-col lg:flex-row items-center lg:space-x-4 p-3 rounded-xl transition-all duration-200 ${
              activeTab === 'video' 
              ? 'bg-white shadow-sm text-[#1049DA]' 
              : 'text-gray-400 hover:bg-gray-100'
            }`}
          >
            <Video size={22} fill={activeTab === 'video' ? 'currentColor' : 'none'} />
            <span className="text-[10px] lg:text-sm font-bold mt-1 lg:mt-0 uppercase lg:capitalize tracking-wider">Video</span>
          </button>

          {/* Menu Chat AI */}
          <button 
            onClick={() => setActiveTab('ai')} 
            className={`w-full flex flex-col lg:flex-row items-center lg:space-x-4 p-3 rounded-xl transition-all duration-200 ${
              activeTab === 'ai' 
              ? 'bg-white shadow-sm text-[#1049DA]' 
              : 'text-gray-400 hover:bg-gray-100'
            }`}
          >
            <div className={activeTab === 'ai' ? 'text-[#1049DA]' : 'text-purple-500'}>
              <Sparkles size={22} fill={activeTab === 'ai' ? 'currentColor' : 'none'} />
            </div>
            <span className="text-[10px] lg:text-sm font-bold mt-1 lg:mt-0 uppercase lg:capitalize tracking-wider">Chat AI</span>
          </button>

          <div className="h-[1px] bg-gray-200 my-4 mx-2"></div>

          {/* Menu Class */}
          <button 
            onClick={() => setActiveTab('class')} 
            className={`w-full flex flex-col lg:flex-row items-center lg:space-x-4 p-3 rounded-xl transition-all duration-200 ${
              activeTab === 'class' 
              ? 'bg-white shadow-sm text-[#1049DA]' 
              : 'text-gray-400 hover:bg-gray-100'
            }`}
          >
            <Presentation size={22} />
            <span className="text-[10px] lg:text-sm font-bold mt-1 lg:mt-0 uppercase lg:capitalize tracking-wider">Class</span>
          </button>
          
          {/* Menu Telephone */}
          <button 
            onClick={() => setActiveTab('telephone')} 
            className={`w-full flex flex-col lg:flex-row items-center lg:space-x-4 p-3 rounded-xl transition-all duration-200 ${
              activeTab === 'telephone' 
              ? 'bg-white shadow-sm text-[#1049DA]' 
              : 'text-gray-400 hover:bg-gray-100'
            }`}
          >
            <Phone size={22} fill={activeTab === 'telephone' ? 'currentColor' : 'none'} />
            <span className="text-[10px] lg:text-sm font-bold mt-1 lg:mt-0 uppercase lg:capitalize tracking-wider">Telephone</span>
          </button>
        </nav>
      </div>

      {/* --- BAGIAN BAWAH --- */}
      <div className="px-4 space-y-4">
        {/* Tombol Settings */}
        <button 
          onClick={() => setActiveTab('settings')}
          className={`w-full flex flex-col lg:flex-row items-center lg:space-x-4 p-3 rounded-xl transition-all duration-200 ${
            activeTab === 'settings' 
            ? 'bg-white shadow-sm text-[#1049DA]' 
            : 'text-gray-400 hover:bg-gray-100'
          }`}
        >
          <Settings size={22} />
          <span className="text-[10px] lg:text-sm font-bold mt-1 lg:mt-0 uppercase lg:capitalize tracking-wider">Settings</span>
        </button>

        {/* Kartu Profil User */}
        <div 
          onClick={() => setActiveTab('profile')}
          className={`hidden lg:flex items-center p-3 rounded-2xl space-x-3 border cursor-pointer transition-all duration-200 ${
            activeTab === 'profile'
            ? 'bg-white border-blue-100 shadow-sm'
            : 'bg-gray-200/50 border-transparent hover:bg-gray-200'
          }`}
        >
          <div className="w-10 h-10 bg-[#1049DA] rounded-xl flex items-center justify-center text-white font-black shadow-sm group-hover:scale-105 transition-transform">
            K
          </div>
          <div className="flex-1 overflow-hidden text-left">
            <p className={`text-xs font-bold truncate uppercase tracking-tight ${activeTab === 'profile' ? 'text-[#1049DA]' : 'text-gray-800'}`}>
              Khaliq Kikum
            </p>
            <p className="text-[10px] text-gray-500 truncate font-medium uppercase tracking-tighter">
              Informatika BSI
            </p>
          </div>
        </div>
        
        {/* Tombol Logout (SEKARANG SUDAH AKTIF) */}
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center lg:justify-start lg:space-x-3 p-3 text-red-500 hover:bg-red-50 rounded-xl transition-all group"
        >
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="hidden lg:inline text-sm font-bold">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;