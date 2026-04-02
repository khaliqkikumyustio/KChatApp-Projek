import React from 'react';
import { 
  Grid, 
  Bookmark, 
  Tag, 
  Settings, 
  MapPin, 
  Link as LinkIcon, 
  Calendar,
  Edit3
} from 'lucide-react';

const ProfileWindow = () => {
  // Data dummy untuk statistik
  const stats = [
    { label: "Postingan", count: "4" },
    { label: "Pengikut", count: "100" },
    { label: "Mengikuti", count: "100" },
  ];

  // Data dummy untuk grid postingan (seperti Instagram)
  const posts = [
    { id: 1, color: "bg-blue-100", title: "Project React" },
    { id: 2, color: "bg-purple-100", title: "UI Design" },
    { id: 3, color: "bg-green-100", title: "Networking" },
    { id: 4, color: "bg-orange-100", title: "BSI Life" },
  ];

  return (
    <div className="flex-1 h-full bg-white overflow-y-auto font-sans">
      {/* --- HEADER / COVER AREA --- */}
      <div className="max-w-4xl mx-auto pt-10 px-8">
        
        {/* Info Utama Profile */}
        <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-16 mb-12">
          {/* Foto Profil Besar */}
          <div className="relative mb-6 md:mb-0">
            <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-tr from-yellow-400 to-purple-600 p-1 rounded-full shadow-xl">
              <div className="w-full h-full bg-white rounded-full p-1">
                <div className="w-full h-full bg-[#1049DA] rounded-full flex items-center justify-center text-white text-5xl font-black shadow-inner">
                  K
                </div>
              </div>
            </div>
          </div>

          {/* Detail Text & Stats */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6 mb-6">
              <h2 className="text-2xl font-light text-gray-800 tracking-tight">khaliq_yustio</h2>
              <div className="flex space-x-2 justify-center">
                <button className="px-5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-bold rounded-lg transition-colors">
                  Edit Profile
                </button>
                <button className="p-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                  <Settings size={20} />
                </button>
              </div>
            </div>

            {/* Statistik */}
            <div className="flex justify-center md:justify-start space-x-8 mb-6">
              {stats.map((s, i) => (
                <div key={i} className="flex flex-col md:flex-row md:space-x-1 items-center">
                  <span className="font-bold text-gray-800">{s.count}</span>
                  <span className="text-gray-500 text-sm">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Bio */}
            <div className="space-y-1">
              <p className="font-bold text-gray-800">Khaliq Kikum Yustio</p>
              <p className="text-sm text-gray-600 leading-relaxed max-w-md">
                Hidup seperti larry 🦞 <br />
                S1 Informatika @ Universitas Bina Sarana Informatika <br />
                Cybersecurity Enthusiast | Web Developer
              </p>
              <div className="flex items-center justify-center md:justify-start space-x-4 pt-2 text-blue-600 text-xs font-bold">
                <span className="flex items-center"><MapPin size={12} className="mr-1"/> Jakarta, ID</span>
                <span className="flex items-center"><LinkIcon size={12} className="mr-1"/> github.com/khaliq</span>
              </div>
            </div>
          </div>
        </div>

        {/* --- TABS NAV (Grid, Saved, Tagged) --- */}
        <div className="border-t border-gray-100">
          <div className="flex justify-center space-x-12">
            <button className="flex items-center space-x-2 py-4 border-t border-gray-800 -mt-[1px] text-xs font-bold uppercase tracking-widest text-gray-800">
              <Grid size={14} />
              <span>Postingan</span>
            </button>
            <button className="flex items-center space-x-2 py-4 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-gray-600">
              <Bookmark size={14} />
              <span>Tersimpan</span>
            </button>
            <button className="flex items-center space-x-2 py-4 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-gray-600">
              <Tag size={14} />
              <span>Ditandai</span>
            </button>
          </div>
        </div>

        {/* --- POSTS GRID --- */}
        <div className="grid grid-cols-3 gap-1 md:gap-8 pb-20">
          {posts.map((post) => (
            <div 
              key={post.id} 
              className={`aspect-square ${post.color} rounded-sm md:rounded-xl cursor-pointer hover:opacity-90 transition-opacity flex items-center justify-center border border-gray-50`}
            >
               <span className="text-[10px] md:text-sm font-black text-gray-400 uppercase tracking-tighter opacity-50">
                 {post.title}
               </span>
            </div>
          ))}
          {/* Placeholder kotak kosong untuk melengkapi grid */}
          <div className="aspect-square bg-gray-50 border border-dashed border-gray-200 rounded-xl flex items-center justify-center">
             <Edit3 size={24} className="text-gray-200" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileWindow;