import React, { useState } from 'react';
import { ShoppingBag, ArrowRight, Heart, Trash2, Tag, Percent, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Cart: React.FC = () => {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    toggleWishlist, 
    wishlist,
    setActiveTab,
    selectedProduct,
    setSelectedProduct,
    availableCoupons,
    appliedCoupon,
    applyCouponCode,
    removeCouponCode
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success?: boolean; message?: string } | null>(null);

  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const calculateSubtotal = () => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  };

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCouponCode(couponInput);
    setCouponFeedback(res);
    setCouponInput('');
  };

  const handleTransferToWishlist = (item: any) => {
    const alreadyInWish = wishlist.some((p) => p.id === item.product.id);
    if (!alreadyInWish) {
      toggleWishlist(item.product);
    }
    removeFromCart(item.product.id, item.selectedSize, item.selectedColor);
    alert(`Moved ${item.product.title} to your wishlist safe space! 🤍`);
  };

  const handleApplyQuickCoupon = (code: string) => {
    const res = applyCouponCode(code);
    setCouponFeedback(res);
  };

  const subtotal = calculateSubtotal();
  const discountAmount = appliedCoupon ? Number((subtotal * (appliedCoupon.discountPercent / 100)).toFixed(2)) : 0;
  const total = Number((subtotal - discountAmount).toFixed(2));

  return (
    <div className="py-4 px-4 md:px-8 max-w-7xl mx-auto text-slate-800 dark:text-zinc-100 text-left">
      
      {/* Title */}
      <div className="mb-10">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-pink-600 dark:text-pink-305">Checkout Preparation</span>
        <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wide mt-1 text-slate-950 dark:text-white">
          My Shopping Bag
        </h1>
        <p className="text-xs text-slate-400 mt-1">Review your selections before customized luxury packaging. Free express VIP delivery.</p>
      </div>

      {cart.length === 0 ? (
        <div className="py-16 text-center rounded-3xl border-2 border-dashed border-purple-100 dark:border-zinc-800 bg-purple-50/10 dark:bg-zinc-950/10">
          <ShoppingBag className="w-12 h-12 text-purple-305 mx-auto animate-pulse mb-3" strokeWidth={1} />
          <h3 className="text-md font-serif font-bold text-slate-850 dark:text-zinc-200 mt-2">Your Shopping Bag is Airy</h3>
          <p className="text-xs text-slate-450 mt-1 max-w-sm mx-auto">Browse sarees, skincare sets, or block sandals and add them here to continue your StyleSphere look!</p>
          <button
            onClick={() => setActiveTab('women')}
            className="mt-5 py-2.5 px-6 rounded-full bg-gradient-to-r from-purple-600 to-pink-550 text-white text-xs font-serif font-medium shadow animate-pulse"
          >
            Start Filling Closets
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Cart items list (Column Span 7/8) */}
          <div className="lg:col-span-7 space-y-4">
            {cart.map((item, idx) => (
              <div 
                key={`${item.product.id}-${item.selectedSize || ''}-${item.selectedColor || ''}-${idx}`}
                className="p-4.5 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 luxury-shadow flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
              >
                
                {/* Product details */}
                <div className="flex items-center gap-4 cursor-pointer" onClick={() => {
                  setSelectedProduct(item.product);
                  setActiveTab(`product-${item.product.id}`);
                }}>
                  <div className="w-16 h-22 rounded-xl overflow-hidden bg-slate-50 shrink-0">
                    <img src={item.product.images[0]} alt={item.product.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-left">
                    <span className="text-[9px] uppercase font-serif tracking-widest text-pink-650 dark:text-pink-300 font-bold">{item.product.brand}</span>
                    <h4 className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white line-clamp-1">{item.product.title}</h4>
                    
                    {/* Size and Color specifications */}
                    <div className="flex flex-wrap gap-2 mt-1">
                      {item.selectedSize && (
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/40 text-purple-750 dark:text-purple-305">
                          Size: {item.selectedSize}
                        </span>
                      )}
                      {item.selectedColor && (
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-pink-50 dark:bg-pink-955/40 text-pink-700 dark:text-pink-300">
                          Color: {item.selectedColor}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Pricing & Control blocks */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 border-purple-50 pt-2.5 sm:pt-0">
                  
                  {/* Quantity manager */}
                  <div className="flex items-center border border-purple-100 dark:border-zinc-800 rounded-lg overflow-hidden shrink-0">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                      className="px-2.5 py-1 hover:bg-purple-50 dark:hover:bg-zinc-800 text-slate-500 font-mono text-xs"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-bold font-sans text-purple-855 dark:text-purple-300">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                      className="px-2.5 py-1 hover:bg-purple-50 dark:hover:bg-zinc-800 text-slate-500 font-mono text-xs"
                    >
                      +
                    </button>
                  </div>

                  {/* Calculated Single block Total cost */}
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold font-sans text-slate-900 dark:text-zinc-100">
                      {formatINR(item.product.price * item.quantity)}
                    </p>
                    <p className="text-[10px] text-slate-400">({formatINR(item.product.price)} each)</p>
                  </div>

                  {/* Fast Action commands */}
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => handleTransferToWishlist(item)}
                      className="p-1.5 rounded-lg bg-slate-50 dark:bg-zinc-800/80 text-rose-405 hover:bg-rose-50 text-slate-400 hover:text-rose-500 transition-colors"
                      title="Move to Wishlist"
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                      className="p-1.5 rounded-lg bg-slate-50 dark:bg-zinc-800/80 text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>

          {/* Pricing Summary Side Drawer (Column Span 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Interactive coupon codes panel */}
            <div className="p-6 rounded-2xl glass-panel border border-purple-100/25 dark:border-white/10 luxury-shadow space-y-4">
              <h3 className="font-serif font-medium text-sm text-purple-900 dark:text-purple-300 flex items-center gap-1.5">
                <Tag className="w-4.5 h-4.5 text-pink-400" /> Apply Royal Coupons
              </h3>

              <form onSubmit={handleCouponSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter code: e.g. ROYALTY"
                  className="flex-1 text-xs uppercase font-sans font-bold tracking-wider p-2.5 rounded-xl border border-purple-100 dark:border-zinc-800 bg-white/45 outline-none focus:ring-1 focus:ring-purple-400"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-serif font-semibold shadow"
                >
                  Verify
                </button>
              </form>

              {/* Coupon execution feedback */}
              {couponFeedback && (
                <p className={`text-[10px] font-sans ${couponFeedback.success ? 'text-emerald-550' : 'text-rose-550'}`}>
                  {couponFeedback.message}
                </p>
              )}

              {/* Quick Coupon taps */}
              <div className="pt-2 border-t border-purple-50/50 dark:border-zinc-805 space-y-2">
                <span className="text-[9px] uppercase tracking-wider text-slate-450 block">Available Boutique Scents:</span>
                <div className="space-y-1.5">
                  {availableCoupons.map((coupon) => {
                    const isApplied = appliedCoupon?.code === coupon.code;
                    return (
                      <div 
                        key={coupon.code} 
                        className={`p-2.5 rounded-xl border flex items-center justify-between transition-colors ${
                          isApplied 
                            ? 'border-emerald-500 bg-emerald-50/10 dark:bg-emerald-900/10 text-emerald-600 dark:text-emerald-450' 
                            : 'border-purple-100/10 dark:border-zinc-800 hover:border-purple-300 cursor-pointer'
                        }`}
                        onClick={() => !isApplied && handleApplyQuickCoupon(coupon.code)}
                      >
                        <div className="text-left">
                          <p className="text-xs font-bold font-sans flex items-center gap-1">
                            <Percent className="w-3.5 h-3.5 text-pink-400" /> {coupon.code}
                          </p>
                          <p className="text-[9px] text-slate-400 mt-0.5">{coupon.description}</p>
                        </div>
                        {isApplied ? (
                          <div className="flex items-center gap-1.5">
                            <span className="text-[9px] font-bold uppercase py-0.5 px-1.5 rounded bg-emerald-500 text-white">Active</span>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                removeCouponCode();
                              }}
                              className="text-slate-400 hover:text-slate-650"
                              title="Remove coupon"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-[10px] font-semibold text-purple-600 underline">Apply</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Calculations Summary block */}
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-50 dark:border-white/5 luxury-shadow space-y-4">
              <h3 className="font-serif font-semibold text-sm border-b border-purple-50 pb-2 mb-4">
                Grand Summary Total
              </h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-bold">{formatINR(subtotal)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-555 font-semibold">
                    <span>Coupon Deduct ({appliedCoupon.code})</span>
                    <span>-{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-500">Shipping</span>
                  <span className="text-emerald-600 font-semibold uppercase font-sans tracking-wide">Complimentary VIP</span>
                </div>
                <div className="border-t border-purple-50 pt-3 flex justify-between items-baseline">
                  <span className="text-sm font-bold">Grand Total</span>
                  <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-750 to-pink-500 font-sans">
                    {formatINR(total)}
                  </span>
                </div>
              </div>

              {/* Continue checkout CTA */}
              <button
                onClick={() => setActiveTab('checkout')}
                className="w-full mt-4 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-serif font-medium text-xs shadow-md flex items-center justify-center gap-2 group transform active:scale-98"
              >
                Proceed to Secure Checkout
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-[11px] text-slate-450 leading-relaxed italic text-center text-slate-400">
                ⭐ 100% Secure SSL encrypted gate check. Free returns.
              </p>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
