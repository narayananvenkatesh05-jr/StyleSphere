import React from 'react';
import { Star, ShieldCheck, Heart, Eye } from 'lucide-react';
import { instagramStores, products } from '../data/fashionData';
import { useApp } from '../context/AppContext';

export const InstagramStores: React.FC = () => {
  const { addToCart, wishlist, toggleWishlist, setSelectedProduct, setActiveTab } = useApp();

  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const handleProductDetail = (p: any) => {
    setSelectedProduct(p);
    setActiveTab(`product-${p.id}`);
  };

  return (
    <div className="py-4 px-4 md:px-8 max-w-7xl mx-auto text-slate-800 dark:text-zinc-100">
      
      {/* Editorial Header Banner */}
      <div className="mb-10 p-6 md:p-8 rounded-3xl bg-gradient-to-tr from-pink-100/55 via-[#FDF4FF] to-white dark:from-zinc-950 dark:via-purple-950/20 dark:to-zinc-900 border border-purple-100/10 dark:border-white/5 flex flex-col md:flex-row items-center justify-between text-left gap-6 shadow-sm">
        <div className="max-w-2xl">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-pink-600 dark:text-pink-305">Curated Communities</span>
          <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wide mt-1 text-slate-950 dark:text-white">
            Homegrown Indian Instagram Stores
          </h1>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            Unveiling slow-fashioned handcrafted independent darlings. Bypass endless manual direct messaging—we aggregate checkout and standard dispatch tracking straight to your door!
          </p>
        </div>
        <div className="flex gap-4 shrink-0 font-sans text-xs">
          <div className="px-5 py-3 rounded-2xl bg-white dark:bg-zinc-900 text-center border border-purple-100/20 shadow-sm">
            <p className="text-lg font-serif font-bold text-purple-650">13+</p>
            <p className="text-[9px] text-slate-400">Vetted Boutiques</p>
          </div>
          <div className="px-5 py-3 rounded-2xl bg-white dark:bg-zinc-900 text-center border border-purple-100/20 shadow-sm">
            <p className="text-lg font-serif font-bold text-pink-500">100%</p>
            <p className="text-[9px] text-slate-400">Artisan Weaved</p>
          </div>
        </div>
      </div>

      {/* Stores vertical list with carousel or product previews */}
      <div className="space-y-12 text-left">
        {instagramStores.map((store) => {
          // Fetch real featured products for this store
          const featured = products.filter((p) => p.instagramStoreId === store.id);

          return (
            <div 
              key={store.id}
              className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-purple-50/50 dark:border-white/5 luxury-shadow flex flex-col lg:flex-row gap-8 items-start hover:shadow-md transition-shadow"
            >
              
              {/* Left Column: Store Profile summary */}
              <div className="w-full lg:w-72 shrink-0 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-100 to-pink-50 dark:from-purple-950 dark:to-zinc-850 text-3xl flex items-center justify-center font-serif shadow-sm">
                    {store.logo}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-slate-950 dark:text-white leading-tight">
                      {store.name}
                    </h3>
                    <p className="text-xs text-purple-600 dark:text-purple-300 font-sans mt-0.5">{store.handle}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5 py-3 border-y border-purple-50 dark:border-zinc-800 font-sans text-xs">
                  <div>
                    <p className="text-slate-400 text-[10px] uppercase">Followers</p>
                    <p className="font-bold text-purple-750 dark:text-purple-305 mt-0.5 text-sm">{store.followers}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-[10px] uppercase">Client Rating</p>
                    <p className="font-bold text-slate-805 dark:text-zinc-200 mt-0.5 flex items-center text-sm">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500 mr-1" />
                      {store.rating}
                    </p>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-slate-500 dark:text-zinc-405 italic">
                  "{store.description}"
                </p>

                <div className="p-3 rounded-xl bg-purple-50/20 dark:bg-zinc-950/20 border border-purple-100/15">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-purple-800 dark:text-purple-300 flex items-center gap-1.5 leading-none">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" /> StyleSphere VIP Vendor
                  </p>
                  <p className="text-[9px] text-slate-400 mt-1 leading-relaxed">Artisan wages check, sustainable linen dyeing and ethical standard approved with honor.</p>
                </div>

                <button
                  onClick={() => {
                    alert(`Now leaving StyleSphere, follow ${store.name} on Instagram at ${store.handle}! 📸`);
                  }}
                  className="w-full py-2.5 rounded-full border border-purple-200 dark:border-zinc-800 hover:border-purple-400 text-xs font-semibold text-slate-600 hover:text-purple-600 hover:bg-purple-50/25 dark:hover:bg-zinc-950/40 transition-all flex items-center justify-center gap-1.5"
                >
                  Visit Instagram Page
                </button>
              </div>

              {/* Right Column: Mini Catalogue grid */}
              <div className="flex-1 w-full space-y-4">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block font-sans">
                  Curated Catalog ({featured.length} Pieces)
                </span>
                
                {featured.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">Boutique items currently undergoing quality checks in atelier...</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {featured.map((p) => {
                      const isStarred = wishlist.some(f => f.id === p.id);
                      return (
                        <div 
                          key={p.id}
                          className="group rounded-2xl bg-purple-50/15 dark:bg-zinc-950/20 border border-purple-100/10 dark:border-white/5 p-3 flex flex-col justify-between hover:shadow-inner transition-all scale-99 hover:scale-100 relative"
                        >
                          <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3.5 bg-slate-100">
                            <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover group-hover:scale-103 transition-transform" />
                            
                            {/* Fast Actions overlay */}
                            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleProductDetail(p)}
                                className="w-8 h-8 rounded-full bg-white text-slate-800 flex items-center justify-center shadow"
                                title="Inspect product details"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            </div>
                            
                            {/* Star trigger inside images */}
                            <button
                              onClick={() => toggleWishlist(p)}
                              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 dark:bg-zinc-900/90 flex items-center justify-center"
                            >
                              <Heart className={`w-3.5 h-3.5 ${isStarred ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`} />
                            </button>
                          </div>

                          <div className="text-left" onClick={() => handleProductDetail(p)}>
                            <h4 className="text-xs font-serif font-semibold text-slate-950 dark:text-white truncate cursor-pointer hover:underline">{p.title}</h4>
                            <div className="flex items-center justify-between mt-2.5">
                              <span className="text-xs font-bold font-sans text-slate-900 dark:text-zinc-150">{formatINR(p.price)}</span>
                              
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  addToCart(p);
                                  alert(`Added ${p.title} pack to bag 👜`);
                                }}
                                className="text-[10px] font-semibold text-pink-650 dark:text-pink-300 hover:underline flex items-center gap-1.5"
                              >
                                Add to Bag
                              </button>
                            </div>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
