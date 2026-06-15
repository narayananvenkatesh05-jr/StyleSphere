import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface ProductQuickViewProps {
  product: Product;
  onClose: () => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({ product, onClose }) => {
  const { addToCart, wishlist, toggleWishlist, setActiveTab, setSelectedProduct } = useApp();
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : '');
  const [selectedColor, setSelectedColor] = useState(product.colors ? product.colors[0] : '');
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const isInWish = wishlist.some((p) => p.id === product.id);

  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const handleDetailedViewClick = () => {
    setSelectedProduct(product);
    setActiveTab(`product-${product.id}`);
    onClose();
  };

  const handleAddToBag = () => {
    addToCart(product, selectedSize, selectedColor);
    alert(`Added ${product.title} to your bag! 👜`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/40 backdrop-blur-xs transition-opacity overflow-y-auto">
      
      {/* Modal Card Frame */}
      <div className="relative w-full max-w-4xl glass-panel text-slate-800 dark:text-zinc-100 rounded-3xl overflow-hidden luxury-shadow border border-purple-100/20 dark:border-white/10 animate-scale-up my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-white/85 dark:bg-zinc-800/80 hover:bg-rose-50 hover:text-rose-600 transition-colors shadow"
          title="Close Quickview"
        >
          <X className="w-5 h-5 text-slate-500" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left panel: Images Carousel Gallery */}
          <div className="p-6 pb-2 md:pb-6 flex flex-col justify-center bg-purple-50/15 dark:bg-zinc-950/20">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-inner mb-4 bg-purple-50/10">
              <img
                src={product.images[activeImageIdx]}
                alt={product.title}
                className="w-full h-full object-cover transition-all"
                referrerPolicy="no-referrer"
              />
              
              {product.isLuxury && (
                <div className="absolute top-3 left-3 bg-slate-900 border border-amber-400 text-amber-300 text-[9px] uppercase tracking-widest px-3 py-1 rounded-full shadow">
                  Luxury Design
                </div>
              )}
            </div>

            {/* Thumbnail Selectors */}
            {product.images.length > 1 && (
              <div className="flex gap-2 justify-center">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIdx(i)}
                    className={`w-12 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      activeImageIdx === i ? 'border-purple-500 scale-102 shadow' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right panel: Product Description and Options */}
          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase font-serif tracking-widest text-pink-600 dark:text-pink-300 font-bold mb-1 block">
                {product.brand}
              </span>

              <h2 className="text-lg md:text-xl font-serif text-slate-950 dark:text-white font-medium mb-2.5">
                {product.title}
              </h2>

              {/* Star review stats */}
              <div className="flex items-center gap-3 mb-4.5">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, idx) => (
                    <Star 
                      key={idx} 
                      className={`w-4 h-4 ${
                        idx < Math.floor(product.rating) ? 'fill-amber-405 text-amber-400' : 'text-slate-300 dark:text-zinc-700'
                      }`} 
                    />
                  ))}
                  <span className="ml-2 text-xs font-bold font-sans text-slate-650 dark:text-zinc-300">
                    {product.rating} / 5
                  </span>
                </div>
                <span className="text-xs text-slate-400">
                  | &nbsp; {product.reviewsCount} Curated Reviews
                </span>
              </div>

              {/* Price bracket */}
              <div className="flex items-baseline gap-2.5 mb-5 p-3 rounded-2xl bg-purple-50/40 dark:bg-zinc-800/25 border border-purple-100/10 dark:border-white/5">
                <span className="text-xl font-bold text-slate-900 dark:text-zinc-100 font-sans">
                  {formatINR(product.price)}
                </span>
                {product.discount > 0 && (
                  <>
                    <span className="text-xs text-slate-400 line-through">
                      {formatINR(product.originalPrice)}
                    </span>
                    <span className="text-xs text-rose-500 font-semibold">
                      Save {product.discount}% OFF this piece
                    </span>
                  </>
                )}
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-zinc-306 mb-5 italic">
                "{product.description}"
              </p>

              {/* Custom Sizes Selector */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-4">
                  <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider block mb-2">
                    Select Size
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`text-xs px-3.5 py-1.5 rounded-full border transition-all ${
                          selectedSize === sz
                            ? 'bg-purple-600 border-purple-600 text-white font-medium shadow-md'
                            : 'border-purple-100 dark:border-zinc-800 hover:border-purple-400 dark:hover:border-zinc-650'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Colors selector */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-6">
                  <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider block mb-2">
                    Color Motif
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`text-xs px-3.5 py-1.5 rounded-full border transition-all ${
                          selectedColor === color
                            ? 'bg-pink-500 border-pink-500 text-white font-medium shadow'
                            : 'border-purple-100 dark:border-zinc-800 hover:border-pink-300'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Action triggers */}
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-purple-100/30 dark:border-zinc-800">
              
              <button
                onClick={handleAddToBag}
                className="flex-1 py-3 px-6 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-serif font-medium text-xs hover:from-purple-700 hover:to-pink-600 duration-200 shadow-md flex items-center justify-center gap-2 group/btn"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Luxury Bag
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3 rounded-full border transition-colors ${
                  isInWish 
                    ? 'border-transparent bg-rose-50 dark:bg-rose-950/40 text-rose-500' 
                    : 'border-purple-150 dark:border-zinc-800 hover:border-rose-400 hover:text-rose-500'
                }`}
                title="Add to Wishlist"
              >
                <Heart className={`w-4 h-4 ${isInWish ? 'fill-rose-550' : ''}`} />
              </button>

              <button
                onClick={handleDetailedViewClick}
                className="py-3 px-4.5 rounded-full border border-purple-150 dark:border-zinc-800 text-xs font-sans text-slate-600 hover:text-purple-600 hover:border-purple-400 transition-colors flex items-center gap-1.5"
              >
                Full Details <ArrowRight className="w-3 h-3" />
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
