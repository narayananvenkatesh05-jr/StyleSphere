import React from 'react';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart, wishlist, toggleWishlist, setSelectedProduct, setActiveTab } = useApp();

  const isStarred = wishlist.some((p) => p.id === product.id);

  // Elegant currency formatter
  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const handleCardClick = () => {
    setSelectedProduct(product);
    // Custom trigger to tell app to swap main active container view
    // Or we could let quickview handle overlays. Let's open details page.
    setActiveTab(`product-${product.id}`);
  };

  return (
    <div 
      className="group relative rounded-2xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 luxury-shadow flex flex-col justify-between"
    >
      {/* Product Image Frame */}
      <div className="relative aspect-[3/4] overflow-hidden bg-purple-50/10 cursor-pointer" onClick={handleCardClick}>
        
        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-purple-500 to-pink-400 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm font-sans">
            {product.discount}% OFF
          </div>
        )}

        {/* Luxury tag */}
        {product.isLuxury && (
          <div className="absolute top-3 right-12 z-10 bg-slate-900/90 text-amber-300 text-[9px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full shadow-sm">
            Luxe
          </div>
        )}

        {/* Wishlist Button (Floating) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/80 dark:bg-zinc-800/80 backdrop-blur-md flex items-center justify-center text-slate-700 dark:text-zinc-200 hover:scale-110 active:scale-95 transition-all shadow-sm group-hover:bg-white dark:group-hover:bg-zinc-800"
          title="Add to Wishlist"
        >
          <Heart 
            className={`w-4 h-4 transition-colors ${
              isStarred ? 'fill-rose-500 text-rose-500' : 'text-slate-500 dark:text-zinc-300 group-hover:text-rose-500'
            }`} 
          />
        </button>

        {/* Actual Image */}
        <img
          src={product.images[0]}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Action Overlays on Hover */}
        <div className="absolute inset-0 bg-purple-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-10 h-10 rounded-full bg-white dark:bg-zinc-800 text-purple-700 dark:text-purple-300 flex items-center justify-center shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 hover:bg-purple-500 hover:text-white"
            title="Quick View"
          >
            <Eye className="w-5 h-5" />
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
              alert(`${product.title} has been added to your luxury bag! 👜`);
            }}
            className="w-10 h-10 rounded-full bg-white dark:bg-zinc-805 text-pink-500 flex items-center justify-center shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 delay-75 hover:bg-pink-500 hover:text-white"
            title="Instant Buy"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Narrative Info Frame */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        
        <div className="cursor-pointer" onClick={handleCardClick}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] uppercase font-serif tracking-widest text-pink-650 dark:text-pink-300 font-semibold truncate hover:underline">
              {product.brand}
            </span>
            
            {/* Simple Stars indicator */}
            <div className="flex items-center gap-0.5 text-amber-400">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="text-[10px] font-semibold text-slate-500 dark:text-zinc-400">
                {product.rating}
              </span>
            </div>
          </div>

          <h4 className="text-xs font-sans text-slate-800 dark:text-zinc-200 font-medium line-clamp-1 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors mb-2">
            {product.title}
          </h4>
        </div>

        {/* Pricing Segment */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-purple-50/30 dark:border-zinc-800/50">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-sm font-sans font-bold text-slate-900 dark:text-zinc-100">
              {formatINR(product.price)}
            </span>
            {product.discount > 0 && (
              <>
                <span className="text-[10px] text-slate-400 line-through">
                  {formatINR(product.originalPrice)}
                </span>
                <span className="text-[9px] text-rose-500 font-semibold font-sans">
                  ({product.discount}% Off)
                </span>
              </>
            )}
          </div>

          {/* Simple subtle Reviews metric */}
          <span className="text-[9px] text-slate-400 font-medium">
            ({product.reviewsCount} reviews)
          </span>
        </div>

      </div>

    </div>
  );
};
