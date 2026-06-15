import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, Bell, User, Moon, Sun, Menu, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface HeaderProps {
  onToggleSidebarMobile: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebarMobile }) => {
  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    cart,
    wishlist,
    darkMode,
    setDarkMode,
    userProfile
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const mockNotifications = [
    { id: 1, text: '✨ Masaba Print is back! Check out new Kurtas.', time: '2 mins ago', unread: true },
    { id: 2, text: '🎁 SPHERE10 coupon is active. Get 10% off your wishlist.', time: '1 hour ago', unread: true },
    { id: 3, text: '👑 Your custom Juttis are packed in luxury boxes.', time: '1 day ago', unread: false }
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-purple-100/10 dark:border-white/5 py-3 px-4 md:px-8 flex items-center justify-between transition-all duration-300">
      
      {/* Brand Logo & Mobile Trigger */}
      <div className="flex items-center gap-3">
        <button 
          id="mobile-sidebar-trigger"
          onClick={onToggleSidebarMobile}
          className="lg:hidden p-1.5 rounded-full hover:bg-purple-100/30 dark:hover:bg-white/5 text-purple-700 dark:text-purple-300"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <div 
          onClick={() => setActiveTab('home')} 
          className="cursor-pointer flex flex-col group select-none"
        >
          <h1 className="text-xl md:text-2xl font-serif font-semibold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-purple-800 dark:from-purple-300 dark:via-pink-300 dark:to-purple-200 flex items-center gap-1.5 font-medium">
            <span className="transform group-hover:rotate-12 transition-transform duration-300">✨</span>
            StyleSphere
          </h1>
          <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-medium text-purple-500/80 dark:text-pink-300/80 -mt-0.5">
            Everything She Loves
          </span>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="hidden sm:flex items-center flex-1 max-w-md mx-6 relative">
        <Search className="absolute left-3.5 w-4.5 h-4.5 text-purple-400 dark:text-purple-500" />
        <input
          id="global-search-input"
          type="text"
          placeholder="Search sarees, kurtis, beauty, designer bags..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            if (activeTab === 'home' || activeTab === 'settings' || activeTab === 'profile' || activeTab === 'orders' || activeTab === 'contact') {
              setActiveTab('women'); // Route to collection page to display filters
            }
          }}
          className="w-full pl-10 pr-4 py-2 text-sm rounded-full bg-purple-50/50 dark:bg-zinc-900 border border-purple-100/30 dark:border-white/10 text-purple-900 dark:text-purple-100 placeholder-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 focus:border-purple-400 transition-all shadow-inner"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 text-xs text-purple-400 hover:text-purple-600 dark:hover:text-purple-250 font-sans"
          >
            Clear
          </button>
        )}
      </div>

      {/* Actions (Wishlist, Cart, Stylist, Settings, Notifications, Profile) */}
      <div className="flex items-center gap-1.5 md:gap-3">
        
        {/* Ask AI Stylist shortcut */}
        <button
          id="ai-stylist-quick-trigger"
          onClick={() => setActiveTab('stylist')}
          className="relative p-2 rounded-full hover:bg-purple-100/30 dark:hover:bg-white/5 text-purple-700 dark:text-purple-300/90 group"
          title="Personal AI Stylist"
        >
          <Sparkles className="w-5 h-5 text-purple-500 dark:text-pink-300 animate-pulse group-hover:scale-110 duration-200" />
          <span className="absolute -top-1 -right-1 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
          </span>
        </button>

        {/* Change Theme */}
        <button
          id="darkmode-toggle-header"
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-purple-100/30 dark:hover:bg-white/5 text-purple-700 dark:text-purple-300"
          title={darkMode ? 'Light Theme' : 'Dark Theme'}
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            id="notifications-dropdown-trigger"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="p-2 rounded-full hover:bg-purple-100/30 dark:hover:bg-white/5 text-purple-700 dark:text-purple-300 relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 glass-panel rounded-2xl p-4 luxury-shadow border border-purple-100/10 dark:border-white/10 z-50 text-slate-800 dark:text-slate-200">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-purple-100/30 dark:border-white/5">
                <span className="font-serif font-medium text-sm">Royal Updates</span>
                <button 
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-purple-500 hover:underline"
                >
                  Close
                </button>
              </div>
              <div className="space-y-3">
                {mockNotifications.map((notif) => (
                  <div 
                    key={notif.id} 
                    className={`p-2 rounded-xl text-xs flex flex-col gap-1 ${
                      notif.unread ? 'bg-purple-50/50 dark:bg-white/5' : 'opacity-80'
                    }`}
                  >
                    <p className="font-sans leading-relaxed">{notif.text}</p>
                    <span className="text-[10px] text-purple-400 dark:text-purple-500">{notif.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Wishlist Shortcut */}
        <button
          id="wishlist-header-shortcut"
          onClick={() => setActiveTab('wishlist')}
          className="p-2 rounded-full hover:bg-purple-100/30 dark:hover:bg-white/5 text-purple-700 dark:text-purple-300 relative"
          title="Wishlist"
        >
          <Heart className="w-5 h-5" />
          {wishlistCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-rose-450 dark:bg-rose-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow">
              {wishlistCount}
            </span>
          )}
        </button>

        {/* Cart Shortcut */}
        <button
          id="cart-header-shortcut"
          onClick={() => setActiveTab('cart')}
          className="p-2 rounded-full hover:bg-purple-100/30 dark:hover:bg-white/5 text-purple-700 dark:text-purple-300 relative"
          title="Shopping Cart"
        >
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-purple-600 dark:bg-purple-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow">
              {cartCount}
            </span>
          )}
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            id="profile-dropdown-trigger"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="p-1 rounded-full border border-purple-200 dark:border-white/10 flex items-center gap-1.5 focus:outline-none"
            title="Profile details"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-400 to-pink-300 flex items-center justify-center text-white font-serif font-bold text-xs shadow-inner">
              {userProfile.name.charAt(0)}
            </div>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-56 glass-panel rounded-2xl p-3 luxury-shadow z-50 text-slate-800 dark:text-slate-200 text-sm">
              <div className="border-b border-purple-100/35 dark:border-white/5 pb-2 mb-2 px-1">
                <p className="font-serif font-medium text-purple-800 dark:text-purple-300 truncate">{userProfile.name}</p>
                <p className="text-xs text-slate-400 truncate">{userProfile.email}</p>
              </div>
              <ul className="space-y-1">
                <li>
                  <button
                    onClick={() => {
                      setActiveTab('profile');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-2 border-l-2 border-transparent hover:border-purple-400 py-1.5 rounded-lg hover:bg-purple-50/30 dark:hover:bg-white/5 flex items-center gap-2 text-xs"
                  >
                    <User className="w-4 h-4 text-purple-500" /> Account Identity
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setActiveTab('orders');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-2 border-l-2 border-transparent hover:border-purple-400 py-1.5 rounded-lg hover:bg-purple-50/30 dark:hover:bg-white/5 flex items-center gap-2 text-xs"
                  >
                    <ShoppingBag className="w-4 h-4 text-purple-500" /> My Orders
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setActiveTab('settings');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-2 border-l-2 border-transparent hover:border-purple-400 py-1.5 rounded-lg hover:bg-purple-50/30 dark:hover:bg-white/5 flex items-center gap-2 text-xs"
                  >
                    Set Preferences
                  </button>
                </li>
                <li className="border-t border-purple-100/35 dark:border-white/5 mt-2 pt-2">
                  <button
                    onClick={() => {
                      alert('Signed out elegantly from StyleSphere!');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-2 py-1.5 rounded-lg text-rose-500 hover:bg-rose-50/50 dark:hover:bg-white/5 text-xs font-medium"
                  >
                    Sign Out Comfortably
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>

      </div>

    </header>
  );
};
