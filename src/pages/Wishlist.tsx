import React from 'react';
import { Heart, Trash2, ShoppingBag, ShoppingCart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Wishlist: React.FC = () => {
  const { wishlist, toggleWishlist, addToCart, setActiveTab } = useApp();

  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const handleMoveToCart = (p: any) => {
    addToCart(p);
    toggleWishlist(p);
    alert(`Moved ${p.title} elegantly to your shopping bag! 💼`);
  };

  return (
    <div className="py-4 px-4 md:px-8 max-w-7xl mx-auto text-slate-800 dark:text-zinc-100">
      
      {/* Editorial Title */}
      <div className="mb-10 text-left">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-pink-600 dark:text-pink-300">My Sanctuary</span>
        <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wide mt-1 text-slate-950 dark:text-white">
          My Saved Wishlist
        </h1>
        <p className="text-xs text-slate-450 mt-1">
          Keep track of your favorite luxury pieces across private boutiques. Slither them into your checkout cart at any time.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="py-16 text-center rounded-3xl border-2 border-dashed border-purple-100 dark:border-zinc-800 bg-purple-50/10 dark:bg-zinc-950/10">
          <Heart className="w-12 h-12 text-purple-305 mx-auto animate-pulse mb-3" strokeWidth={1} />
          <h3 className="text-md font-serif font-bold text-slate-850 dark:text-zinc-200 mt-2">Your Wishlist Sanctuary is Quiet</h3>
          <p className="text-xs text-slate-450 mt-1 max-w-sm mx-auto">Browse sarees, juttis, or beauty palettes and tap the hearts to fill your private boutique gallery!</p>
          <button
            onClick={() => setActiveTab('women')}
            className="mt-5 py-2.5 px-6 rounded-full bg-gradient-to-r from-purple-600 to-pink-550 text-white text-xs font-serif font-medium shadow"
          >
            Explore Designer Pieces
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <div 
              key={item.id}
              className="group rounded-2xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 overflow-hidden luxury-shadow flex flex-col justify-between"
            >
              
              {/* Product Visual */}
              <div className="relative aspect-[3/4] overflow-hidden bg-purple-55/10">
                <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover transform scale-100 group-hover:scale-104 transition-all" />
                
                {/* Instant Trash remove */}
                <button
                  onClick={() => toggleWishlist(item)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/85 dark:bg-zinc-800/80 hover:bg-rose-50 text-slate-500 hover:text-rose-555 flex items-center justify-center transition-colors shadow-xs"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                
                {item.discount > 0 && (
                  <div className="absolute bottom-3 left-3 bg-rose-500 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow font-sans">
                    SAVE {item.discount}% OFF
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4 flex flex-col justify-between flex-1 text-left">
                <div>
                  <span className="text-[10px] uppercase font-serif tracking-widest text-pink-600 dark:text-pink-300 font-bold block mb-1">
                    {item.brand}
                  </span>
                  <h4 className="text-xs font-medium text-slate-800 dark:text-zinc-200 line-clamp-1 mb-2">
                    {item.title}
                  </h4>
                  <div className="flex items-baseline gap-1.5 mb-4">
                    <span className="text-sm font-bold">{formatINR(item.price)}</span>
                    {item.discount > 0 && (
                      <span className="text-[10px] text-slate-400 line-through">{formatINR(item.originalPrice)}</span>
                    )}
                  </div>
                </div>

                {/* Move to bag CTA */}
                <button
                  onClick={() => handleMoveToCart(item)}
                  className="w-full py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-serif font-medium flex items-center justify-center gap-1.5 shadow"
                >
                  <ShoppingCart className="w-3.5 h-3.5" /> Move to Luxury Bag
                </button>

              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
