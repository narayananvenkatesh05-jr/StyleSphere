import React from 'react';
import { Package, Truck, Calendar, MapPin, ClipboardList, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Orders: React.FC = () => {
  const { orders, setActiveTab } = useApp();

  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  // Define statuses hierarchy
  const orderedStatuses = [
    { key: 'Ordered', title: 'Order Confirmed', description: 'Atelier registered your signature garments' },
    { key: 'Packed', title: 'Luxury Nested Packing', description: 'Infused with fresh lavender essence wrappers' },
    { key: 'Shipped', title: 'Royal Flight Transit', description: 'In transit via premium global flight logistics' },
    { key: 'Out for Delivery', title: 'Local Courier Touch', description: 'Arrived at your regional parcel repository' },
    { key: 'Delivered', title: 'Nesting Unboxed', description: 'Placed in your hands with honor' }
  ];

  const getStatusIndex = (status: string) => {
    const idx = orderedStatuses.findIndex((s) => s.key === status);
    return idx === -1 ? 0 : idx;
  };

  return (
    <div className="py-4 px-4 md:px-8 max-w-7xl mx-auto text-slate-800 dark:text-zinc-100 text-left">
      
      {/* Page header */}
      <div className="mb-10">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-pink-600 dark:text-pink-305">Order Logs</span>
        <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wide mt-1 text-slate-950 dark:text-white">
          My Order Tracking History
        </h1>
        <p className="text-xs text-slate-400 mt-1">Track pending boutique boxes, express flights, and unbox packaging times.</p>
      </div>

      {orders.length === 0 ? (
        <div className="py-16 text-center rounded-3xl border-2 border-dashed border-purple-100 dark:border-zinc-850 bg-purple-50/10 dark:bg-zinc-950/10">
          <Package className="w-12 h-12 text-purple-305 mx-auto mb-3" strokeWidth={1} />
          <h3 className="text-md font-serif font-bold text-slate-850 dark:text-zinc-200 mt-2 font-serif">No active courier boxes currently</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">None of your outfits have left the hangers. Place an order to spawn tracking timelines!</p>
          <button
            onClick={() => setActiveTab('women')}
            className="mt-5 py-2.5 px-6 rounded-full bg-purple-600 text-white text-xs font-serif font-medium shadow"
          >
            Explore Couture Collections
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => {
            const activeIdx = getStatusIndex(order.trackingStatus);

            return (
              <div 
                key={order.id}
                className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-purple-50/50 dark:border-white/5 luxury-shadow space-y-6"
              >
                
                {/* Order Meta row */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-purple-50 dark:border-zinc-800/80 pb-4 text-xs">
                  <div className="space-y-1">
                    <p className="text-slate-400 uppercase text-[9px] tracking-wider">Order Certificate</p>
                    <p className="font-bold text-purple-800 dark:text-purple-300 font-mono text-sm">{order.id}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-400 uppercase text-[9px] tracking-wider">Purchase Timestamp</p>
                    <p className="font-semibold text-slate-700 dark:text-zinc-300 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-pink-400" /> {order.orderDate}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-400 uppercase text-[9px] tracking-wider">Gate Settle</p>
                    <p className="font-bold text-slate-900 dark:text-zinc-100 font-sans">{formatINR(order.totalAmount)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-400 uppercase text-[9px] tracking-wider">Payment channel</p>
                    <p className="font-semibold px-2 py-0.5 rounded bg-purple-50 dark:bg-zinc-950/80 text-[10px] text-purple-700 dark:text-purple-300">
                      {order.paymentMethod}
                    </p>
                  </div>
                </div>

                {/* Grid layout for Tracking vs Products */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Left panel: Visual shipment tracker timeline (Column 7) */}
                  <div className="lg:col-span-7 bg-purple-50/15 dark:bg-zinc-950/20 p-5 rounded-2xl border border-purple-100/10 dark:border-white/5">
                    <h3 className="font-serif font-bold text-purple-900 dark:text-purple-300 text-xs uppercase tracking-wider mb-5 flex items-center gap-1.5 border-b border-purple-100/20 pb-2">
                      <Truck className="w-4 h-4 text-pink-400" /> Live Express Transit monitors
                    </h3>

                    <div className="relative pl-6 border-l-2 border-purple-100/50 dark:border-zinc-800 space-y-6">
                      {orderedStatuses.map((stat, sIdx) => {
                        const isDone = sIdx <= activeIdx;
                        const isCurrent = sIdx === activeIdx;

                        return (
                          <div key={stat.key} className="relative text-left">
                            
                            {/* Visual Bullet indicators */}
                            <div className={`absolute -left-[31px] top-0.5 w-4 h-4 rounded-full border-2 transition-all flex items-center justify-center ${
                              isDone 
                                ? 'bg-purple-600 border-purple-600 text-white' 
                                : 'bg-white dark:bg-zinc-900 border-slate-300'
                            }`}>
                              {isDone && <CheckCircle2 className="w-3 h-3 text-white fill-purple-600" />}
                            </div>

                            <div className={isDone ? 'opacity-100' : 'opacity-40'}>
                              <h4 className={`text-xs font-bold leading-none ${isCurrent ? 'text-pink-600 dark:text-pink-300 text-sm' : 'text-slate-800 dark:text-zinc-200'}`}>
                                {stat.title}
                                {isCurrent && (
                                  <span className="ml-2 font-bold font-mono text-[8px] uppercase tracking-wider px-2 py-0.5 rounded bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-300 inline-block align-middle">
                                    Live Stage
                                  </span>
                                )}
                              </h4>
                              <p className="text-[10px] text-slate-450 mt-1">{stat.description}</p>
                            </div>

                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right panel: Items summarized inside this cargo box (Column 5) */}
                  <div className="lg:col-span-5 space-y-4">
                    <h3 className="font-serif font-bold text-xs uppercase tracking-wider text-slate-450 flex items-center gap-1.5 border-b pb-2 mb-4">
                      <ClipboardList className="w-4 h-4" /> Package Contents ({order.items.length} items)
                    </h3>

                    <div className="space-y-3.5 max-h-52 overflow-y-auto pr-1">
                      {order.items.map((cartItem, cIdx) => (
                        <div key={cIdx} className="flex gap-3 text-left">
                          <div className="w-9 h-12 rounded bg-slate-50 overflow-hidden shrink-0">
                            <img src={cartItem.product.images[0]} alt={cartItem.product.title} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 truncate">
                            <h4 className="text-xs font-medium text-slate-800 dark:text-zinc-200 truncate">{cartItem.product.title}</h4>
                            <div className="flex flex-wrap gap-2 text-[9px] text-slate-400 mt-1">
                              <span>Brand: {cartItem.product.brand}</span>
                              {cartItem.selectedSize && <span>• Size: {cartItem.selectedSize}</span>}
                              <span>• Qty: {cartItem.quantity}</span>
                            </div>
                          </div>
                          <span className="text-xs font-bold font-mono text-slate-800 dark:text-zinc-250 shrink-0">
                            {formatINR(cartItem.product.price * cartItem.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Ship address details */}
                    <div className="pt-4 mt-4 border-t border-purple-50 dark:border-zinc-805 text-xs text-slate-500 text-left space-y-1.5">
                      <p className="text-[9px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-purple-500" /> Nesting Delivery address
                      </p>
                      <p className="font-bold text-slate-700 dark:text-zinc-300">{order.shippingAddress.fullName}</p>
                      <p className="text-[11px] leading-relaxed truncate">{order.shippingAddress.addressLine}</p>
                      <p className="text-[11px]">{order.shippingAddress.city}, {order.shippingAddress.state}, {order.shippingAddress.postalCode}</p>
                    </div>

                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
