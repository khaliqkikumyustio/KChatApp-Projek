import React from 'react';
// Tambahkan 'Settings' di dalam daftar import di bawah ini
import { 
  User, 
  Lock, 
  Bell, 
  Paintbrush, 
  ShieldCheck, 
  HelpCircle, 
  ChevronRight,
  Camera,
  Globe,
  Settings // <--- Ini yang tadi kurang, Liq!
} from 'lucide-react';

const SettingsWindow = () => {
  const settingsGroups = [
    {
      title: "Account Preferences",
      items: [
        { icon: <User size={20} />, label: "Edit Profile", desc: "Change your name, bio, and profile picture", color: "text-blue-500" },
        { icon: <Globe size={20} />, label: "Language", desc: "English (US) - Indonesia", color: "text-orange-500" },
      ]
    },
    {
      title: "Security & Privacy",
      items: [
        { icon: <Lock size={20} />, label: "Privacy", desc: "Last seen, profile photo, and groups", color: "text-green-500" },
        { icon: <ShieldCheck size={20} />, label: "Security", desc: "Two-step verification and security notifications", color: "text-purple-500" },
      ]
    },
    {
      title: "App Settings",
      items: [
        { icon: <Bell size={20} />, label: "Notifications", desc: "Message, group & class tones", color: "text-red-500" },
        { icon: <Paintbrush size={20} />, label: "Appearance", desc: "Light mode, wallpapers, and font size", color: "text-blue-600" },
      ]
    }
  ];

  return (
    <div className="flex-1 h-full flex bg-[#F8F9FD]/50 overflow-hidden font-sans">
      
      {/* --- KOLOM KIRI: SETTINGS LIST --- */}
      <aside className="w-96 border-r border-gray-100 flex flex-col bg-white">
        <header className="p-8">
          <h1 className="text-4xl font-black text-[#1049DA] italic tracking-tighter mb-2">Settings</h1>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Personalize your experience</p>
        </header>

        <div className="flex-1 overflow-y-auto px-6 pb-10 space-y-8">
          {/* Profile Quick Card */}
          <div className="bg-gray-50 rounded-3xl p-5 border border-gray-100 flex items-center space-x-4">
            <div className="relative group">
              <div className="w-16 h-16 bg-[#1049DA] rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-blue-100">K</div>
              <div className="absolute -bottom-1 -right-1 bg-white p-1.5 rounded-lg shadow-sm border border-gray-100 cursor-pointer hover:scale-110 transition-transform">
                <Camera size={14} className="text-gray-600" />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">Khaliq Kikum</h2>
              <p className="text-xs text-gray-400 font-medium">Informatika BSI • Semester 4</p>
            </div>
          </div>

          {/* Mapping Groups */}
          {settingsGroups.map((group, idx) => (
            <div key={idx} className="space-y-3">
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2">{group.title}</h3>
              <div className="space-y-1">
                {group.items.map((item, i) => (
                  <div 
                    key={i} 
                    className="flex items-center justify-between p-3.5 rounded-2xl hover:bg-gray-50 cursor-pointer group transition-all"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-2.5 rounded-xl bg-white shadow-sm border border-gray-100 ${item.color}`}>
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{item.label}</p>
                        <p className="text-[10px] text-gray-400 font-medium leading-tight">{item.desc}</p>
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Help Center Button */}
          <div className="pt-4">
            <button className="w-full flex items-center justify-center space-x-2 p-4 bg-blue-50 text-[#1049DA] rounded-2xl font-bold text-sm hover:bg-blue-100 transition-colors border border-blue-100">
              <HelpCircle size={18} />
              <span>Visit Help Center</span>
            </button>
          </div>
        </div>
      </aside>

      {/* --- KOLOM KANAN: DETAIL VIEW --- */}
      <main className="flex-1 flex flex-col items-center justify-center p-20 text-center">
        <div className="max-w-md">
          <div className="w-20 h-20 bg-white rounded-[28px] shadow-sm flex items-center justify-center mx-auto mb-6 border border-gray-100">
            {/* Sekarang ikon ini tidak akan error karena sudah di-import */}
            <Settings size={40} className="text-[#1049DA] animate-[spin_10s_linear_infinite]" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Pusat Pengaturan</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Pilih menu di sebelah kiri untuk mengatur profil, keamanan, atau tampilan aplikasi KChatApp kamu.
          </p>
        </div>

        <div className="absolute bottom-10 text-center">
           <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">KChatApp v1.0.4 - 2026</p>
           <p className="text-[9px] text-gray-400 font-medium mt-1">Made with precision for BSI Students</p>
        </div>
      </main>

    </div>
  );
};

export default SettingsWindow;