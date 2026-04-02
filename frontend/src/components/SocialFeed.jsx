import React from 'react';
import { Search, Sparkles, Heart, MessageCircle } from 'lucide-react';

const SocialFeed = () => {
  // Data dummy konten
  const posts = [
    { id: 1, url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b", likes: "1.2k" },
    { id: 2, url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5", likes: "850" },
    { id: 3, url: "https://images.unsplash.com/photo-1587620962725-abab7fe55159", likes: "2.4k" },
    { id: 4, url: "https://images.unsplash.com/photo-1510511459019-5dee99214fd0", likes: "1.5k" },
    { id: 5, url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c", likes: "900" },
    { id: 6, url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97", likes: "3.1k" },
  ];

  return (
    <div className="flex-1 h-full flex flex-col bg-[#F8F9FD] overflow-hidden">
      {/* Header Social Media */}
      <div className="p-8 bg-white border-b border-gray-100 flex items-center justify-between">
        <div>
           <h1 className="text-4xl font-black text-[#1049DA] italic tracking-tighter">Social Media</h1>
           <div className="flex space-x-6 mt-4 text-sm font-bold text-gray-400">
             <button className="text-[#1049DA] border-b-2 border-[#1049DA] pb-1">Beranda</button>
             <button className="hover:text-gray-600">For your</button>
             <button className="text-blue-600">+ Posting</button>
             <button className="hover:text-gray-600">Notifikasi</button>
           </div>
        </div>
        
        {/* Search Bar */}
        <div className="relative w-72">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Cari..." 
            className="w-full bg-gray-100 border-none rounded-2xl py-2.5 pl-11 pr-4 focus:ring-2 focus:ring-[#1049DA]/20 outline-none"
          />
        </div>
      </div>

      {/* Grid Feed */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div key={post.id} className="group relative aspect-square bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer">
              <img 
                src={post.url} 
                alt="post" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {/* Overlay Hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-6 text-white font-bold">
                <div className="flex items-center"><Heart size={20} className="mr-2 fill-white" /> {post.likes}</div>
                <div className="flex items-center"><MessageCircle size={20} className="mr-2" /> 12</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialFeed;