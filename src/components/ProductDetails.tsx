import React, { useState } from 'react';
import { Star, Heart, ShoppingBag, Truck, ShieldCheck, HeartHandshake, Smile, Sparkles, Send } from 'lucide-react';
import { Product, Review } from '../types';
import { useApp } from '../context/AppContext';
import { products } from '../data/fashionData';

interface ProductDetailsProps {
  product: Product;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  const { addToCart, wishlist, toggleWishlist, setActiveTab, setSelectedProduct } = useApp();
  
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes && product.sizes.length > 0 ? product.sizes[0] : '');
  const [selectedColor, setSelectedColor] = useState(product.colors && product.colors.length > 0 ? product.colors[0] : '');
  const [quantity, setQuantity] = useState(1);

  // Review submission state
  const [reviews, setReviews] = useState<Review[]>([
    { id: 'rev1', userName: 'Aishwarya R.', rating: 5, date: 'May 14, 2026', comment: 'The embroidery is incredibly meticulous! It drapes like water and the lavender tone is very royal.' },
    { id: 'rev2', userName: 'Kriti S.', rating: 4, date: 'June 01, 2026', comment: 'Magnificent quality, looks exactly like the boutique photos. Took 3 days for shipping.' }
  ]);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewName, setNewReviewName] = useState('');

  const isWish = wishlist.some((p) => p.id === product.id);

  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  // Extract related products
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToBag = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize, selectedColor);
    }
    alert(`Added ${quantity} of ${product.title} to your bag! 👜`);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor);
    setActiveTab('cart');
  };

  const handlePostReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;

    const newRev: Review = {
      id: 'rev-' + Date.now(),
      userName: newReviewName.trim() || 'Aesthetic Queen',
      rating: newReviewRating,
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
      comment: newReviewText.trim()
    };

    setReviews([newRev, ...reviews]);
    setNewReviewText('');
    setNewReviewName('');
    alert('Thank you for sharing your royal style review on StyleSphere! ✨');
  };

  return (
    <div className="py-4 px-4 md:px-8 max-w-7xl mx-auto text-slate-800 dark:text-zinc-100">
      
      {/* Back breadcrumb */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={() => setActiveTab('women')}
          className="text-xs uppercase tracking-wider font-semibold text-purple-600 dark:text-purple-300 hover:underline"
        >
          ← Back to Collections
        </button>
        <span className="text-xs text-slate-400">
          Home &nbsp;/&nbsp; {product.category} &nbsp;/&nbsp; {product.subCategory || 'Designer Collection'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 mb-16">
        
        {/* Gallery Segment (Column Span 7) */}
        <div className="lg:col-span-7 flex flex-col md:flex-row gap-4">
          
          {/* Thumbnails list */}
          {product.images.length > 1 && (
            <div className="order-2 md:order-1 flex flex-row md:flex-col gap-3 md:justify-start overflow-x-auto shrink-0 md:w-20">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImageIdx(i)}
                  className={`w-14 h-20 md:w-full rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIdx === i ? 'border-purple-500 scale-102 shadow' : 'border-transparent opacity-80'
                  }`}
                >
                  <img src={img} alt="nav preview" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Large Main Frame */}
          <div className="order-1 md:order-2 flex-1 aspect-[3/4] rounded-3xl overflow-hidden bg-purple-50/15 dark:bg-zinc-900 shadow relative">
            <img
              src={product.images[activeImageIdx]}
              alt={product.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.isLuxury && (
              <span className="absolute bottom-4 left-4 z-10 glass-panel border border-amber-400 text-amber-500 font-serif font-medium text-xs px-3.5 py-1.5 rounded-full shadow-lg">
                👑 Signature Atelier Handcraft
              </span>
            )}
          </div>

        </div>

        {/* Narrative & Options Section (Column Span 5) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs uppercase font-serif tracking-[0.2em] font-bold text-pink-600 dark:text-pink-300">
                {product.brand}
              </span>
              {product.instagramStoreId && (
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-pink-100 dark:bg-pink-950/80 text-pink-700 dark:text-pink-300 font-sans font-medium">
                  Instagram Boutique
                </span>
              )}
            </div>

            <h1 className="text-2xl md:text-3xl font-serif text-slate-950 dark:text-white font-medium mb-3.5 tracking-wide leading-tight">
              {product.title}
            </h1>

            {/* Curated Rating badge */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center py-1 px-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-250 text-amber-500 text-xs font-bold font-sans">
                <Star className="w-4.5 h-4.5 fill-amber-500 text-amber-500 mr-1.5" />
                {product.rating} / 5
              </div>
              <span className="text-xs text-slate-400">
                Based on {reviews.length} Verified Buyers
              </span>
            </div>

            {/* Custom pricing layout */}
            <div className="p-4.5 rounded-2xl bg-gradient-to-tr from-purple-50/50 via-pink-50/40 to-white dark:from-zinc-900/60 dark:to-zinc-850/80 border border-purple-100/20 dark:border-white/5 mb-6.5">
              <div className="flex items-baseline gap-3.5">
                <span className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-zinc-50 font-sans">
                  {formatINR(product.price)}
                </span>
                {product.discount > 0 && (
                  <>
                    <span className="text-sm text-slate-400 line-through">
                      {formatINR(product.originalPrice)}
                    </span>
                    <span className="text-xs text-rose-500 font-semibold uppercase tracking-wider">
                      Save {product.discount}% OFF Current Price
                    </span>
                  </>
                )}
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Inclusive of all royal taxes + Free shipping globally on this designer masterpiece.</p>
            </div>

            <div className="mb-6.5">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Heritage details</h3>
              <p className="text-xs md:text-sm leading-relaxed text-slate-650 dark:text-zinc-305">
                {product.description}
              </p>
            </div>

            {/* Option: Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-5">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2.5">
                  Choose Sizing
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`text-xs px-4.5 py-2 rounded-xl border transition-all ${
                        selectedSize === sz
                          ? 'bg-purple-600 border-purple-600 text-white font-semibold shadow-md scale-[1.02]'
                          : 'border-purple-100 dark:border-zinc-800 hover:border-purple-400 text-slate-600 dark:text-zinc-300'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Option: Colors */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-6">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2.5">
                  Signature Palette
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`text-xs px-4.5 py-2 rounded-xl border transition-all ${
                        selectedColor === color
                          ? 'bg-pink-500 border-pink-500 text-white font-semibold shadow'
                          : 'border-purple-100 dark:border-zinc-800 hover:border-pink-300 text-slate-600 dark:text-zinc-300'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mb-8 flex items-center gap-4.5">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Quantity
              </span>
              <div className="flex items-center border border-purple-100 dark:border-zinc-850 rounded-xl overflow-hidden shadow-inner">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 py-1.5 hover:bg-purple-50 dark:hover:bg-zinc-800 text-slate-500"
                >
                  -
                </button>
                <span className="px-4.5 font-bold font-sans text-sm text-purple-800 dark:text-purple-300">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3.5 py-1.5 hover:bg-purple-50 dark:hover:bg-zinc-800 text-slate-500"
                >
                  +
                </button>
              </div>
            </div>

          </div>

          {/* Multi-tier Add Buttons */}
          <div className="space-y-3.5">
            <div className="flex gap-3">
              <button
                onClick={handleAddToBag}
                className="flex-1 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-serif font-medium text-xs hover:from-purple-700 hover:to-pink-600 duration-200 shadow-md flex items-center justify-center gap-2 transform active:scale-98"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                Add to Luxury Bag
              </button>
              
              <button
                onClick={handleBuyNow}
                className="flex-1 py-3.5 rounded-full bg-slate-900 text-white font-serif font-medium text-xs hover:bg-black transition-colors duration-200 shadow flex items-center justify-center gap-1.5"
              >
                Instant Buy Now
              </button>
              
              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3.5 rounded-full border transition-all ${
                  isWish 
                    ? 'border-transparent bg-rose-50 dark:bg-rose-950/40 text-rose-550 shadow-md' 
                    : 'border-purple-150 dark:border-zinc-800 hover:border-rose-400 hover:text-rose-500 text-slate-500'
                }`}
                title="Heart to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWish ? 'fill-rose-500' : ''}`} />
              </button>
            </div>

            {/* Quick Stylist Consultation shortcut */}
            <button
              onClick={() => {
                setActiveTab('stylist');
                // Auto seed assistant with product consultation prompt
                const consultPrompt = `Would you recommend some style combinations for the "${product.brand} - ${product.title}"? What jewelry, makeup, and shoes coordinate beautifully with it?`;
                localStorage.setItem('stylesphere_consult_seed', consultPrompt);
              }}
              className="w-full py-2.5 rounded-xl border border-dashed border-purple-300 dark:border-white/10 hover:border-purple-500 bg-purple-50/15 dark:bg-zinc-950/20 text-xs text-purple-700 dark:text-purple-300 font-serif font-medium flex items-center justify-center gap-2 group transition-all"
            >
              <Sparkles className="w-4 h-4 text-pink-400 group-hover:scale-110" />
              Consult StyleSphere AI Stylist on this outfit
            </button>
          </div>

          {/* Premium attributes bullets */}
          <div className="grid grid-cols-3 gap-3.5 border-t border-purple-100/30 dark:border-zinc-800 mt-8 pt-6">
            <div className="text-center">
              <Truck className="w-5 h-5 text-purple-500 mx-auto mb-1.5" />
              <p className="text-[10px] font-bold uppercase tracking-wider">VIP Transit</p>
              <p className="text-[9px] text-slate-400">Complimentary 3-Day Delivery</p>
            </div>
            <div className="text-center">
              <ShieldCheck className="w-5 h-5 text-purple-500 mx-auto mb-1.5" />
              <p className="text-[10px] font-bold uppercase tracking-wider">Royal Seal</p>
              <p className="text-[9px] text-slate-400">100% Authentic Quality</p>
            </div>
            <div className="text-center">
              <HeartHandshake className="w-5 h-5 text-purple-500 mx-auto mb-1.5" />
              <p className="text-[10px] font-bold uppercase tracking-wider">Hassle-Free</p>
              <p className="text-[9px] text-slate-400">Complimentary Return Pickups</p>
            </div>
          </div>

        </div>

      </div>

      {/* Interactive Review Section */}
      <section className="mb-16 border-t border-purple-50/50 dark:border-zinc-800/80 pt-10">
        <h2 className="text-xl font-serif font-semibold text-slate-950 dark:text-white tracking-wide mb-6">
          Conversations & Reviews ({reviews.length})
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Reviews list (Span 7) */}
          <div className="lg:col-span-7 space-y-4">
            {reviews.map((rev) => (
              <div 
                key={rev.id} 
                className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 luxury-shadow flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-purple-900 dark:text-purple-300 font-serif">{rev.userName}</h4>
                    <span className="text-[10px] text-slate-400">{rev.date}</span>
                  </div>
                  <div className="flex gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400' : 'text-slate-250'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-650 dark:text-zinc-305">
                  "{rev.comment}"
                </p>
              </div>
            ))}
          </div>

          {/* Post Review Form (Span 5) */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl glass-panel border border-purple-100/20 dark:border-white/10 luxury-shadow">
              <h3 className="text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-1.5 font-serif text-purple-800 dark:text-purple-300">
                <Smile className="w-4 h-4 text-pink-400" /> Share Your Styling Verdict
              </h3>
              
              <form onSubmit={handlePostReview} className="space-y-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name, queen"
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-purple-100 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900 focus:ring-1 focus:ring-purple-400 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Rating Star Selection</label>
                  <div className="flex gap-1.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReviewRating(star)}
                        className="p-0.5 transform hover:scale-115 duration-100"
                        title={`${star} Stars`}
                      >
                        <Star className={`w-6 h-6 ${star <= newReviewRating ? 'fill-amber-450 text-amber-400' : 'text-slate-300 dark:text-zinc-700'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Review verdict</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe how this piece fits, the design look, texture, and aesthetic details..."
                    value={newReviewText}
                    onChange={(e) => setNewReviewText(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-purple-100 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900 focus:ring-1 focus:ring-purple-400 outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-purple-600 text-white text-xs font-serif font-medium hover:bg-purple-700 flex items-center justify-center gap-1.5 shadow"
                >
                  <Send className="w-3.5 h-3.5" /> Submit Royal Verdict
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="mb-8 p-6 rounded-3xl bg-purple-50/15 dark:bg-zinc-950/20 border border-purple-100/10 dark:border-white/5">
          <h2 className="text-lg font-serif font-medium text-slate-950 dark:text-white tracking-wide mb-6 flex items-center gap-2">
            ✨ Creative Complements & Similar Delights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((relProduct) => (
              <div 
                key={relProduct.id}
                onClick={() => {
                  setSelectedProduct(relProduct);
                  setActiveImageIdx(0);
                  setQuantity(1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="p-3 bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 rounded-2xl cursor-pointer group flex gap-3 hover:-translate-y-1 transition-all shadow-sm"
              >
                <div className="w-16 h-20 rounded-lg overflow-hidden shrink-0 bg-slate-100">
                  <img src={relProduct.images[0]} alt={relProduct.title} className="w-full h-full object-cover group-hover:scale-105 transition-all" />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-[9px] uppercase tracking-wider text-pink-650 dark:text-pink-300 font-bold">{relProduct.brand}</span>
                  <h4 className="text-xs font-medium text-slate-800 dark:text-zinc-200 line-clamp-1 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                    {relProduct.title}
                  </h4>
                  <span className="text-xs font-bold text-slate-900 dark:text-zinc-100 mt-1">{formatINR(relProduct.price)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
