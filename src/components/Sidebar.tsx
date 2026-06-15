import React from 'react';
import { 
  Sparkles, 
  Sparkle,
  Shirt, 
  Flower2, 
  Crown, 
  Footprints, 
  ShoppingBag, 
  Scissors, 
  Gem, 
  Instagram, 
  Percent, 
  Heart, 
  User, 
  Settings as SettingsIcon, 
  MessageSquare,
  Home,
  ChevronRight,
  Sliders
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface SidebarProps {
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpenMobile, onCloseMobile }) => {
  const { activeTab, setActiveTab, cart, wishlist } = useApp();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const mainNavItems = [
    { id: 'home', label: 'Home Page', icon: Home },
    { id: 'women', label: 'Women', icon: Shirt },
    { id: 'beauty', label: 'Beauty', icon: Flower2 },
    { id: 'accessories', label: 'Accessories', icon: Crown },
    { id: 'footwear', label: 'Footwear', icon: Footprints },
    { id: 'bags', label: 'Bags', icon: ShoppingBag },
    { id: 'hair-accessories', label: 'Hair Accessories', icon: Scissors },
    { id: 'jewellery', label: 'Jewellery', icon: Gem },
  ];

  const specialtyNavItems = [
    { id: 'luxury-brands', label: 'Luxury Brands', icon: Sparkle, badge: 'Luxe' },
    { id: 'instagram-stores', label: 'Instagram Stores', icon: Instagram, count: null },
    { id: 'stylist', label: 'AI Stylist Assistant', icon: Sparkles, badge: 'New AI' },
    { id: 'ai-lab', label: 'AI Fashion Atelier Lab', icon: Sliders, badge: 'ML Models' },
  ];

  const shoppingNavItems = [
    { id: 'wishlist', label: 'Wishlist', icon: Heart, count: wishlistCount },
    { id: 'cart', label: 'Cart', icon: ShoppingBag, count: cartCount },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, count: null },
    { id: 'profile', label: 'Profile', icon: User, count: null },
    { id: 'settings', label: 'Settings', icon: SettingsIcon, count: null },
    { id: 'contact', label: 'Contact', icon: MessageSquare, count: null },
  ];

  const handleNavItemClick = (tabId: string) => {
    setActiveTab(tabId);
    onCloseMobile();
  };

  const RenderNavItem = (item: any) => {
    const IconComponent = item.icon;
    const isActive = activeTab === item.id;

    return (
      <button
        key={item.id}
        onClick={() => handleNavItemClick(item.id)}
        className={`w-full group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left border-l-2 transition-all duration-300 relative ${
          isActive 
            ? 'border-purple-500 bg-purple-50/70 dark:bg-zinc-800/80 text-purple-700 dark:text-purple-300 font-medium' 
            : 'border-transparent text-slate-600 dark:text-zinc-400 hover:bg-purple-50/20 dark:hover:bg-zinc-800/30 hover:border-purple-350 dark:hover:text-purple-250 hover:text-purple-700'
        }`}
      >
        <div className="flex items-center gap-3">
          <IconComponent className={`w-4.5 h-4.5 ${
            isActive ? 'text-purple-600 dark:text-purple-300' : 'text-slate-400 dark:text-zinc-500 group-hover:text-purple-400'
          }`} />
          <span className="text-xs tracking-wide">{item.label}</span>
        </div>

        {item.badge && (
          <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-400 text-white shadow-sm font-sans">
            {item.badge}
          </span>
        )}

        {item.count !== undefined && item.count !== null && item.count > 0 && (
          <span className="text-[10px] font-bold px-1.5 rounded-full bg-purple-100 dark:bg-purple-950/80 text-purple-750 dark:text-purple-300 font-sans">
            {item.count}
          </span>
        )}

        <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transform translate-x-1 group-hover:translate-x-0 transition-all duration-300 text-purple-400" />
      </button>
    );
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full overflow-y-auto px-4 py-6">
      
      {/* Brand Aesthetic Card */}
      <div className="mb-6 p-4 rounded-2xl bg-gradient-to-tr from-purple-100/50 via-pink-50/50 to-white dark:from-zinc-900 dark:via-purple-950/20 dark:to-zinc-900 border border-purple-100/40 dark:border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 transform translate-x-3 -translate-y-3 opacity-15">
          <Sparkles className="w-20 h-20 text-purple-400" />
        </div>
        <div className="flex items-center gap-2 mb-1">
          <div className="p-1 rounded-lg bg-purple-500 text-white animate-pulse">
            <Sparkle className="w-4 h-4" />
          </div>
          <span className="text-xs font-serif font-semibold tracking-wider text-purple-700 dark:text-pink-300">StyleSphere Premium</span>
        </div>
        <p className="text-[10px] leading-relaxed text-slate-500 dark:text-zinc-405">
          Step into a grand gallery crafted exclusively for her exquisite desires.
        </p>
      </div>

      {/* Main Categories Section */}
      <div className="space-y-4">
        <div>
          <h3 className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-zinc-500 mb-2">
            The Gallery
          </h3>
          <div className="space-y-1">
            {mainNavItems.map(RenderNavItem)}
          </div>
        </div>

        {/* Curation Labels */}
        <div>
          <h3 className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-zinc-500 mb-2">
            Signature Curation
          </h3>
          <div className="space-y-1">
            {specialtyNavItems.map(RenderNavItem)}
          </div>
        </div>

        {/* Personalized Bag & Settings */}
        <div>
          <h3 className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-zinc-500 mb-2">
            My Sanctuary
          </h3>
          <div className="space-y-1">
            {shoppingNavItems.map(RenderNavItem)}
          </div>
        </div>
      </div>

      {/* Footer Branding Credit */}
      <div className="mt-auto pt-8 pb-4 text-center border-t border-purple-100/20 dark:border-zinc-800">
        <p className="text-[9px] text-slate-400 dark:text-zinc-600 font-sans tracking-widest uppercase">
          ✨ StyleSphere © 2026
        </p>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block w-72 h-[calc(100vh-65px)] sticky top-[65px] border-r border-purple-100/10 dark:border-white/5 bg-transparent shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Sidebar Backdrop */}
      {isOpenMobile && (
        <div 
          onClick={onCloseMobile}
          className="lg:hidden fixed inset-0 bg-purple-950/40 backdrop-blur-xs z-50 transition-opacity duration-300"
        />
      )}

      {/* Mobile Drawer Sidebar Container */}
      <aside className={`lg:hidden fixed top-0 bottom-0 left-0 w-72 glass-panel border-r border-purple-100/20 dark:border-white/10 z-55 transition-transform duration-350 ease-out ${
        isOpenMobile ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-purple-100/20 dark:border-white/5">
          <div className="flex flex-col">
            <h2 className="text-lg font-serif font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 dark:from-purple-300 dark:to-pink-300">
              StyleSphere
            </h2>
            <span className="text-[8px] tracking-widest text-purple-400 uppercase">Everything She Loves</span>
          </div>
          <button 
            onClick={onCloseMobile}
            className="text-slate-400 hover:text-slate-600 text-xs tracking-wider"
          >
            Collapse
          </button>
        </div>
        <div className="h-[calc(100vh-65px)]">
          <SidebarContent />
        </div>
      </aside>
    </>
  );
};
