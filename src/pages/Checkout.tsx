import React, { useState } from 'react';
import { ShieldCheck, Truck, CreditCard, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Checkout: React.FC = () => {
  const { cart, userProfile, placeOrder, appliedCoupon, setActiveTab } = useApp();

  const [selectedAddressId, setSelectedAddressId] = useState(userProfile.addresses[0]?.id || '');
  const [paymentMethod, setPaymentMethod] = useState('UPI-GPay');
  
  // New customized address state
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullName: '',
    addressLine: '',
    city: '',
    state: '',
    postalCode: '',
    phone: '',
    tag: 'Home' as 'Home' | 'Work' | 'Other'
  });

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

  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.addressLine || !newAddress.fullName) return;

    const added = {
      ...newAddress,
      id: 'addr-' + Date.now(),
    };

    userProfile.addresses.push(added); // append to local list
    setSelectedAddressId(added.id);
    setIsAddingAddress(false);
    setNewAddress({
      fullName: '',
      addressLine: '',
      city: '',
      state: '',
      postalCode: '',
      phone: '',
      tag: 'Home'
    });
    alert('Boutique address directory updated successfully!');
  };

  const handleAuthorizePurchase = () => {
    const address = userProfile.addresses.find((a) => a.id === selectedAddressId);
    if (!address) {
      alert('Please specify a delivery address, queen!');
      return;
    }

    placeOrder(address, paymentMethod);
    alert('Congratulations, queen! Your bespoke payment is authorized and your order is logged inside the royal atelier ledger! 👑');
  };

  const subtotal = calculateSubtotal();
  const discountAmount = appliedCoupon ? Number((subtotal * (appliedCoupon.discountPercent / 100)).toFixed(2)) : 0;
  const total = Number((subtotal - discountAmount).toFixed(2));

  // Payment channels config
  const paymentOptions = [
    { id: 'UPI-GPay', name: 'Google Pay (UPI)', icon: '📱' },
    { id: 'UPI-PhonePe', name: 'PhonePe (UPI)', icon: '🔮' },
    { id: 'UPI-Paytm', name: 'Paytm Wallet', icon: '💎' },
    { id: 'CreditCard', name: 'Credit / Debit Card', icon: '💳' },
    { id: 'NetBanking', name: 'Net Banking transfer', icon: '🏦' },
    { id: 'COD', name: 'Cash On Delivery', icon: '🤝' }
  ];

  return (
    <div className="py-4 px-4 md:px-8 max-w-7xl mx-auto text-slate-800 dark:text-zinc-100 text-left">
      
      {/* Editorial Title */}
      <div className="mb-10">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-pink-600 dark:text-pink-305">Secure Enclave</span>
        <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wide mt-1 text-slate-950 dark:text-white">
          Secure Checkout
        </h1>
        <p className="text-xs text-slate-400 mt-1">Configure your personal nesting variables and choice of payments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Columns Form configurations (Column Span 7) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Phase A: Delivery Address selection */}
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 luxury-shadow">
            <div className="flex items-center justify-between border-b border-purple-50 pb-3 mb-4">
              <h3 className="font-serif font-semibold text-sm">A. Nesting Address Directory</h3>
              
              {!isAddingAddress && (
                <button
                  onClick={() => setIsAddingAddress(true)}
                  className="text-xs font-semibold text-purple-650 hover:underline"
                >
                  + Add Address
                </button>
              )}
            </div>

            {/* If adding new address */}
            {isAddingAddress ? (
              <form onSubmit={handleAddAddressSubmit} className="space-y-3.5 mt-2">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Princess Name"
                      className="w-full text-xs p-2.5 rounded-xl border border-purple-100 bg-white"
                      value={newAddress.fullName}
                      onChange={(e) => setNewAddress({...newAddress, fullName: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Cell Contact</label>
                    <input
                      type="text"
                      required
                      placeholder="+91 xxxxx xxxxx"
                      className="w-full text-xs p-2.5 rounded-xl border border-purple-100 bg-white"
                      value={newAddress.phone}
                      onChange={(e) => setNewAddress({...newAddress, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    placeholder="Suite, Villa, Apartment, Street details"
                    className="w-full text-xs p-2.5 rounded-xl border border-purple-100 bg-white"
                    value={newAddress.addressLine}
                    onChange={(e) => setNewAddress({...newAddress, addressLine: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">City</label>
                    <input
                      type="text"
                      required
                      className="w-full text-xs p-2.5 rounded-xl border border-purple-100 bg-white"
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({...newAddress, city: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">State</label>
                    <input
                      type="text"
                      required
                      className="w-full text-xs p-2.5 rounded-xl border border-purple-100 bg-white"
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({...newAddress, state: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Pincode</label>
                    <input
                      type="text"
                      required
                      className="w-full text-xs p-2.5 rounded-xl border border-purple-100 bg-white"
                      value={newAddress.postalCode}
                      onChange={(e) => setNewAddress({...newAddress, postalCode: e.target.value})}
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-end pt-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setIsAddingAddress(false)}
                    className="py-1.5 px-4 rounded-full border text-slate-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="py-1.5 px-6 rounded-full bg-purple-600 text-white font-semibold"
                  >
                    Save Address
                  </button>
                </div>

              </form>
            ) : (
              /* Display addresses */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userProfile.addresses.map((addr) => {
                  const isChecked = selectedAddressId === addr.id;
                  return (
                    <div
                      key={addr.id}
                      onClick={() => setSelectedAddressId(addr.id)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        isChecked 
                          ? 'border-purple-600 bg-purple-50/15' 
                          : 'border-purple-100/50 dark:border-zinc-800'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[9px] uppercase tracking-wider bg-purple-120 text-purple-700 dark:bg-purple-950 px-2 py-0.5 rounded-md font-bold">
                          {addr.tag}
                        </span>
                        {isChecked && <CheckCircle2 className="w-4.5 h-4.5 text-purple-600 fill-purple-100 dark:fill-zinc-900" />}
                      </div>
                      <h4 className="text-xs font-bold">{addr.fullName}</h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed truncate">{addr.addressLine}</p>
                      <p className="text-[11px] text-slate-500">{addr.city}, {addr.state} • {addr.postalCode}</p>
                      <p className="text-[10px] text-slate-400 mt-1 font-mono">{addr.phone}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Phase B: Choose Payment Channels */}
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 luxury-shadow">
            <h3 className="font-serif font-semibold text-sm border-b border-purple-50 pb-3 mb-4">
              B. Payment Authorization Channel
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {paymentOptions.map((opt) => {
                const isSelected = paymentMethod === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`p-3.5 rounded-2xl border-2 transition-all flex items-center justify-between cursor-pointer ${
                      isSelected 
                        ? 'border-purple-600 bg-purple-50/10' 
                        : 'border-purple-100/60 dark:border-zinc-805'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{opt.icon}</span>
                      <span className="text-xs font-bold text-slate-700 dark:text-zinc-200">{opt.name}</span>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'border-purple-600' : 'border-slate-300'
                    }`}>
                      {isSelected && <div className="w-2 h-2 rounded-full bg-purple-600"></div>}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Dummy credit card fields if chosen card */}
            {paymentMethod === 'CreditCard' && (
              <div className="mt-4 p-4 rounded-xl bg-purple-50/15 border border-purple-100/20 grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-3">
                  <label className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Debit Card Number</label>
                  <input type="text" placeholder="xxxx xxxx xxxx 8899" className="w-full text-xs p-2 rounded-lg border bg-white" />
                </div>
                <div>
                  <label className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Cardholder Name</label>
                  <input type="text" placeholder="MADHU VARSHINI V" className="w-full text-xs p-2 rounded-lg border bg-white" />
                </div>
                <div>
                  <label className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Expiry Date</label>
                  <input type="text" placeholder="12 / 30" className="w-full text-xs p-2 rounded-lg border bg-white" />
                </div>
                <div>
                  <label className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Private CVV</label>
                  <input type="password" placeholder="•••" className="w-full text-xs p-2 rounded-lg border bg-white" />
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right Columns Calculations & Checkout Items (Column Span 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Miniature Cart Items list */}
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-50/50 dark:border-white/5 luxury-shadow">
            <h3 className="font-serif font-semibold text-sm border-b border-purple-50 pb-2.5 mb-4">
              My Selection ({cart.length})
            </h3>
            <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
              {cart.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-13 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                    <img src={item.product.images[0]} alt={item.product.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate">{item.product.title}</h4>
                    <p className="text-[9.5px] text-slate-450 mt-0.5">Qty: {item.quantity} • {item.selectedSize || 'Free Size'}</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-900 dark:text-zinc-100">
                    {formatINR(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Checkout pricing overview */}
          <div className="p-6 rounded-2xl glass-panel border border-purple-100/25 dark:border-white/10 luxury-shadow space-y-4">
            <h3 className="font-serif font-semibold text-sm border-b border-purple-50 pb-2 mb-4">
              Checkout Totals
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Cart value</span>
                <span className="font-bold">{formatINR(subtotal)}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-emerald-555 font-semibold">
                  <span>Secret Coupon applied</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500">Delivery transport charge</span>
                <span className="text-emerald-600 font-bold font-sans">Complimentary</span>
              </div>
              <div className="border-t border-purple-50 pt-3 flex justify-between items-baseline">
                <span className="text-sm font-bold">Total Payment due</span>
                <span className="text-lg font-bold text-purple-750 dark:text-pink-300 font-sans">
                  {formatINR(total)}
                </span>
              </div>
            </div>

            <button
              onClick={handleAuthorizePurchase}
              className="w-full mt-4 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-serif font-semibold text-xs shadow-md flex items-center justify-center gap-1.5 transition-shadow"
            >
              <CreditCard className="w-4.5 h-4.5" /> Authorize & Pay {formatINR(total)}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 mt-2">
              <ShieldCheck className="w-4 h-4 text-purple-500" /> Authorized payment is locked securely under SSL systems.
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
