import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatList from './components/ChatList';
import SocialFeed from './components/SocialFeed';
import AIChatWindow from './components/AIChatWindow';
import ClassWindow from './components/ClassWindow';
import TelephoneWindow from './components/TelephoneWindow';
import SettingsWindow from './components/SettingsWindow';
import ProfileWindow from './components/ProfileWindow';
import LoginWindow from './components/LoginWindow'; // Import Login

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // State login
  const [activeTab, setActiveTab] = useState('chat');

  // Fungsi Login & Logout
  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab('chat'); // Reset tab ke default saat logout
  };

  // JIKA BELUM LOGIN, TAMPILKAN HALAMAN LOGIN
  if (!isLoggedIn) {
    return <LoginWindow onLogin={handleLogin} />;
  }

  // JIKA SUDAH LOGIN, TAMPILKAN DASHBOARD (Kodingan lama kamu)
  return (
    <div className="flex h-screen bg-white overflow-hidden font-sans text-gray-900">
      {/* Passing handleLogout ke Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />

      {activeTab === 'ai' ? (
        <AIChatWindow />
      ) : activeTab === 'video' ? (
        <SocialFeed />
      ) : activeTab === 'class' ? (
        <ClassWindow />
      ) : activeTab === 'telephone' ? (
        <TelephoneWindow />
      ) : activeTab === 'settings' ? (
        <SettingsWindow />
      ) : activeTab === 'profile' ? (
        <ProfileWindow />
      ) : (
        <>
          <ChatList />
          <main className="flex-1 flex flex-col bg-white">
            {/* ... Header & Chat Window kamu yang sebelumnya ... */}
            <header className="h-20 border-b border-gray-100 flex items-center justify-between px-8 bg-white">
               <h1 className="text-base font-bold text-gray-800">Jocelyn Vetrovs</h1>
            </header>
            <div className="flex-1 p-6 bg-[#F8F9FD]/30">
               <p className="text-sm text-gray-500 italic">Selamat datang kembali, Khaliq!</p>
            </div>
          </main>
        </>
      )}
    </div>
  );
}

export default App;