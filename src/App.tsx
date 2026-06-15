import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ProductQuickView } from './components/ProductQuickView';
import { ProductDetails } from './components/ProductDetails';
import { AIStylist } from './components/AIStylist';
import boutiqueBg from './assets/images/boutique_portrait_bg_1781503306850.jpg';

// Pages
import { Home } from './pages/Home';
import { CategoryView } from './pages/CategoryView';
import { InstagramStores } from './pages/InstagramStores';
import { Wishlist } from './pages/Wishlist';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Orders } from './pages/Orders';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { Contact } from './pages/Contact';
import { AILab } from './pages/AILab';

import { Product } from './types';

const MainAppContent: React.FC = () => {
  const { activeTab, darkMode, selectedProduct, bgOpacity, bgEnabled } = useApp();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Render active component relative to current state tab
  const renderTabContent = () => {
    if (activeTab === 'home') {
      return <Home />;
    }
    if (activeTab === 'instagram-stores') {
      return <InstagramStores />;
    }
    if (activeTab === 'wishlist') {
      return <Wishlist />;
    }
    if (activeTab === 'cart') {
      return <Cart />;
    }
    if (activeTab === 'checkout') {
      return <Checkout />;
    }
    if (activeTab === 'orders') {
      return <Orders />;
    }
    if (activeTab === 'profile') {
      return <Profile />;
    }
    if (activeTab === 'settings') {
      return <Settings />;
    }
    if (activeTab === 'contact') {
      return <Contact />;
    }
    if (activeTab === 'stylist') {
      return <AIStylist />;
    }
    if (activeTab === 'ai-lab') {
      return <AILab />;
    }

    // Dynamic product details tab check
    if (activeTab.startsWith('product-')) {
      if (selectedProduct) {
        return <ProductDetails product={selectedProduct} />;
      }
      return <CategoryView categoryKey="women" onQuickView={setQuickViewProduct} />;
    }

    // Dynamic Category view mapping
    // Tabs map: 'women', 'beauty', 'accessories', 'footwear', 'bags', 'hair-accessories', 'jewellery', 'luxury-brands'
    const catKey = activeTab === 'luxury-brands' ? 'luxury' : activeTab;
    return <CategoryView categoryKey={catKey} onQuickView={setQuickViewProduct} />;
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-[#FFF7FB] dark:bg-zinc-950 font-sans text-slate-800 dark:text-zinc-100 flex transition-colors duration-300 relative overflow-hidden">
        
        {/* Signature Silhouette Floral Background Image */}
        {bgEnabled && (
          <div 
            className="fixed inset-0 pointer-events-none bg-no-repeat bg-center bg-cover transition-all duration-300 z-0 select-none"
            style={{ 
              backgroundImage: `url(${boutiqueBg})`,
              opacity: bgOpacity,
            }}
          />
        )}
        
        {/* Navigation Sidebar */}
        <Sidebar />

        {/* Central screen content viewport */}
        <div className="flex-1 flex flex-col min-w-0">
          
          <Header />
          
          {/* Main Content Workspace with smooth transition layout wrapper */}
          <main className="flex-1 overflow-x-hidden focus:outline-none py-6">
            <div className="animate-fade-in">
              {renderTabContent()}
            </div>
          </main>

        </div>

        {/* Quick inspection layer */}
        {quickViewProduct && (
          <ProductQuickView
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
          />
        )}

      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
