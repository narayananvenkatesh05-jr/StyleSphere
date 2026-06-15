import React, { useState } from 'react';
import { Sparkles, ArrowRight, Star, ArrowUpRight, Gift, Trophy, ShieldCheck, Mail, ArrowRightLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { products, instagramStores } from '../data/fashionData';

export const Home: React.FC = () => {
  const { setActiveTab, setSelectedProduct } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsLetterSuccess, setNewsletterSuccess] = useState(false);

  // Fetch 3-4 trending luxurious items for hero/bento
  const trendingProducts = products.filter(p => p.isLuxury).slice(0, 3);
  const beautyShowcase = products.filter(p => p.category === 'beauty').slice(0, 2);
  const footwearShowcase = products.filter(p => p.category === 'footwear').slice(0, 2);

  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSuccess(true);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterSuccess(false), 5000);
  };

  return (
    <div className="w-full text-slate-800 dark:text-zinc-100 font-sans">
      
      {/* 1. Dramatic Hero Section */}
      <section className="relative rounded-3xl overflow-hidden py-16 px-6 md:px-12 mb-12 bg-gradient-to-tr from-purple-100 via-pink-50 to-white dark:from-zinc-950 dark:via-purple-950/25 dark:to-zinc-900 border border-purple-100/40 dark:border-white/5 luxury-shadow flex flex-col lg:flex-row items-center gap-10">
        
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-300/30 dark:bg-purple-900/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-pink-300/25 dark:bg-pink-900/10 rounded-full blur-3xl -z-10 animate-pulse [animation-delay:2s]"></div>

        {/* Hero Narrative (Left) */}
        <div className="flex-1 space-y-6 text-center lg:text-left z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/40 border border-purple-200/30 dark:border-white/5 text-purple-700 dark:text-pink-300 text-xs font-semibold uppercase tracking-widest leading-none">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" /> Couture Collection 2026
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-900 via-purple-750 to-pink-600 dark:from-purple-300 dark:via-purple-100 dark:to-pink-300 tracking-wide leading-tight">
            Everything She Loves,<br />All In One Place.
          </h2>

          <p className="text-xs sm:text-sm md:text-md opacity-85 leading-relaxed text-slate-600 dark:text-zinc-300 max-w-xl mx-auto lg:mx-0">
            StyleSphere is India’s supreme aggregated sanctuary built exclusively for women’s fashion. From heritage silks of Ritu Kumar and high-beauty Sephora bars, to trending homegrown Instagram communities.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              onClick={() => setActiveTab('women')}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-serif font-medium text-xs shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 group"
            >
              Explore Women's Closet 
              <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1.5 transition-transform" />
            </button>
            
            <button
              onClick={() => setActiveTab('instagram-stores')}
              className="px-6 py-3.5 rounded-full bg-white dark:bg-zinc-800 text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-zinc-700 font-sans font-medium text-xs shadow hover:bg-purple-50/50 dark:hover:bg-zinc-750 transition-all duration-300"
            >
              Discover Instagram Boutiques
            </button>
          </div>
        </div>

        {/* Hero Visual Card (Right) */}
        <div className="flex-1 relative w-full max-w-md lg:max-w-none flex items-center justify-center">
          
          {/* Main Visual Image frame */}
          <div className="relative aspect-[3/4] w-72 rounded-3xl overflow-hidden border border-purple-100/30 shadow-2xl relative">
            <img
              src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80"
              alt="Model posing in lavender design gown"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Quick Stylist assistant overlay trigger */}
            <div 
              onClick={() => setActiveTab('stylist')}
              className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl glass-panel border border-white/40 dark:border-white/10 flex items-center justify-between cursor-pointer group active:scale-[0.98]"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-pink-500 animate-bounce" />
                <div className="text-left leading-tight">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-purple-900 dark:text-purple-300">StyleSphere AI Stylist</p>
                  <p className="text-[9px] text-slate-500 dark:text-zinc-400">Tap to plan your banquet outfit</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-purple-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Floating Product overlays */}
          {trendingProducts[0] && (
            <div 
              onClick={() => {
                setSelectedProduct(trendingProducts[0]);
                setActiveTab(`product-${trendingProducts[0].id}`);
              }}
              className="absolute -top-6 -left-6 hidden md:flex items-center gap-2.5 p-2 bg-white/90 dark:bg-zinc-900/95 backdrop-blur shadow-xl rounded-2xl border border-purple-100/40 dark:border-white/10 cursor-pointer animate-float scale-90"
            >
              <img src={trendingProducts[0].images[0]} alt="dress thumbnail" className="w-10 h-13 rounded-lg object-cover" />
              <div className="text-left leading-none">
                <span className="text-[8px] uppercase tracking-wider text-pink-600 block">{trendingProducts[0].brand}</span>
                <span className="text-xs font-bold font-serif">{trendingProducts[0].title.split(' ')[0]}...</span>
                <span className="text-xs font-sans font-bold text-slate-900 dark:text-zinc-100 block mt-1">{formatINR(trendingProducts[0].price)}</span>
              </div>
            </div>
          )}

          {trendingProducts[1] && (
            <div 
              onClick={() => {
                setSelectedProduct(trendingProducts[1]);
                setActiveTab(`product-${trendingProducts[1].id}`);
              }}
              className="absolute -bottom-4 -right-4 hidden md:flex items-center gap-2.5 p-2 bg-white/95 dark:bg-zinc-900/95 backdrop-blur shadow-xl rounded-2xl border border-purple-100/40 dark:border-white/10 cursor-pointer animate-float [animation-delay:2s] scale-90"
            >
              <img src={trendingProducts[1].images[0]} alt="kurta thumbnail" className="w-10 h-13 rounded-lg object-cover" />
              <div className="text-left leading-none">
                <span className="text-[8px] uppercase tracking-wider text-pink-650 block">{trendingProducts[1].brand}</span>
                <span className="text-xs font-bold font-serif">{trendingProducts[1].title.split(' ')[0]}...</span>
                <span className="text-xs font-sans font-bold text-slate-900 dark:text-pink-300 block mt-1">{formatINR(trendingProducts[1].price)}</span>
              </div>
            </div>
          )}

        </div>

      </section>

      {/* 2. Brand highlights banner carousel */}
      <section className="mb-14 py-4 border-y border-purple-100/25 dark:border-zinc-850 bg-purple-50/10 dark:bg-zinc-900/10 overflow-hidden relative">
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#FFF7FB] dark:from-zinc-950 to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#FFF7FB] dark:from-zinc-950 to-transparent z-10"></div>
        
        <div className="flex items-center justify-around gap-12 flex-nowrap animate-marquee whitespace-nowrap text-xs uppercase tracking-[0.25em] font-serif font-semibold text-purple-400">
          <span className="hover:text-purple-600 duration-100">House of Masaba</span>
          <span>•</span>
          <span className="hover:text-purple-600 duration-100">Label Ritu Kumar</span>
          <span>•</span>
          <span className="hover:text-purple-600 duration-100">Tata CLiQ Luxury</span>
          <span>•</span>
          <span className="hover:text-purple-600 duration-100">Pastels and Pop</span>
          <span>•</span>
          <span className="hover:text-purple-600 duration-100">Sephora Exclusive</span>
          <span>•</span>
          <span className="hover:text-purple-600 duration-100">AJIO Luxe</span>
          <span>•</span>
          <span className="hover:text-purple-600 duration-100">Khara Kapas</span>
          <span>•</span>
          <span className="hover:text-purple-600 duration-100">Nicobar</span>
        </div>
      </section>

      {/* 3. Bento Grid Categories Showcase */}
      <section className="mb-14">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-serif font-bold text-slate-950 dark:text-white tracking-wide">
            Dynamic Luxury Vaults
          </h3>
          <p className="text-xs text-slate-400">Hand-curated bento paths to complete your boutique wardrobe.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Bento Cell 1: Ethnic Saris Atelier (Column Span 7) */}
          <div 
            onClick={() => setActiveTab('women')}
            className="md:col-span-7 h-80 rounded-2xl overflow-hidden relative group cursor-pointer shadow-md border border-purple-100/10 dark:border-white/5"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1000&auto=format&fit=crop&q=80" 
              alt="Atelier Saree" 
              className="w-full h-full object-cover transform scale-100 group-hover:scale-104 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-6 z-20 text-white text-left">
              <span className="text-[9px] uppercase tracking-widest font-sans font-semibold text-pink-300">Indian Heritage</span>
              <h4 className="text-xl font-serif font-bold mt-1">The Silk & Kundan Atelier</h4>
              <p className="text-xs text-slate-300 mt-1 max-w-sm">Exquisite Kashmiri Aari and heavy Ritu Kumar drapes for majestic events.</p>
              <span className="inline-flex items-center gap-1 text-xs text-pink-300 font-semibold mt-3 group-hover:underline">
                Explore Wardrobe <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* Bento Cell 2: Beauty Cosmetics Bar (Column Span 5) */}
          <div 
            onClick={() => setActiveTab('beauty')}
            className="md:col-span-5 h-80 rounded-2xl overflow-hidden relative group cursor-pointer shadow-md border border-purple-100/10 dark:border-white/5"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80" 
              alt="Sephora beauty" 
              className="w-full h-full object-cover transform scale-100 group-hover:scale-104 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-6 z-20 text-white text-left">
              <span className="text-[9px] uppercase tracking-widest font-sans font-semibold text-pink-300">Glass-Skin dewy</span>
              <h4 className="text-xl font-serif font-bold mt-1">Beauty Bar & Perfumery</h4>
              <p className="text-xs text-slate-300 mt-1 max-w-xs">Palettes from Sephora and fragrances with intense lavender and jasmine oil notes.</p>
              <span className="inline-flex items-center gap-1 text-xs text-pink-300 font-semibold mt-3 group-hover:underline">
                Drape Glow <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* Bento Cell 3: Velvet Shoes Juttis (Column Span 5) */}
          <div 
            onClick={() => setActiveTab('footwear')}
            className="md:col-span-5 h-80 rounded-2xl overflow-hidden relative group cursor-pointer shadow-md border border-purple-100/10 dark:border-white/5"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&auto=format&fit=crop&q=80" 
              alt="Velvet sandal heels" 
              className="w-full h-full object-cover transform scale-100 group-hover:scale-103 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-6 z-20 text-white text-left">
              <span className="text-[9px] uppercase tracking-widest font-sans font-semibold text-pink-300">Artisanal Steps</span>
              <h4 className="text-xl font-serif font-bold mt-1">Festive Velvet Juttis</h4>
              <p className="text-xs text-slate-300 mt-1">Premium zardozi threadwork from Pastels and Pop paired with soft padded soles.</p>
              <span className="inline-flex items-center gap-1 text-xs text-pink-300 font-semibold mt-3 group-hover:underline">
                See Footwear <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* Bento Cell 4: Curated Instagram stores section (Column Span 7) */}
          <div 
            onClick={() => setActiveTab('instagram-stores')}
            className="md:col-span-7 h-80 rounded-2xl overflow-hidden relative group cursor-pointer shadow-md border border-purple-100/10 dark:border-white/5"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=1000&auto=format&fit=crop&q=80" 
              alt="Homegrown Brands" 
              className="w-full h-full object-cover transform scale-100 group-hover:scale-103 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-6 z-20 text-white text-left">
              <span className="text-[9px] uppercase tracking-widest font-sans font-semibold text-pink-300">Independent Boutiques</span>
              <h4 className="text-xl font-serif font-bold mt-1">Indian Homegrown Communities</h4>
              <p className="text-xs text-slate-300 mt-1 max-w-sm">Dainty laces of Kaka by Eliza, cotton sets from Pinklay, and mulmuls of Khara Kapas.</p>
              <span className="inline-flex items-center gap-1 text-xs text-pink-300 font-semibold mt-3 group-hover:underline">
                Meet the Boutiques <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Instagram Boutique Preview Row */}
      <section className="mb-14 p-6 rounded-3xl bg-purple-50/15 dark:bg-zinc-950/25 border border-purple-100/10 dark:border-white/5">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 gap-2">
          <div className="text-left">
            <h3 className="text-xl font-serif font-bold text-slate-950 dark:text-white tracking-wide">
              Featured Homegrown Stores
            </h3>
            <p className="text-xs text-slate-400">Curated boutique brands direct from popular Indian communities.</p>
          </div>
          <button
            onClick={() => setActiveTab('instagram-stores')}
            className="text-xs font-semibold text-purple-600 dark:text-purple-305 hover:underline flex items-center gap-1"
          >
            View All Stores ({instagramStores.length}) <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {instagramStores.slice(0, 4).map((store) => (
            <div 
              key={store.id}
              onClick={() => setActiveTab('instagram-stores')}
              className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 cursor-pointer hover:-translate-y-1 transition-all duration-300 luxury-shadow text-left"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-950/80 text-xl flex items-center justify-center font-serif">
                  {store.logo}
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 font-sans">{store.followers}</p>
                  <p className="text-[9px] text-slate-400">Followers</p>
                </div>
              </div>
              <h4 className="font-serif font-bold text-purple-900 dark:text-purple-300 hover:underline">{store.name}</h4>
              <p className="text-[10px] text-purple-400 font-sans mb-2.5">{store.handle}</p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 line-clamp-2 leading-relaxed mb-4">"{store.description}"</p>
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span className="font-bold text-slate-700 dark:text-zinc-300">{store.rating}</span>
                <span>•</span>
                <span>{store.category}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Trust Badges Statement section */}
      <section className="mb-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center border-y border-purple-100/25 dark:border-zinc-850 py-10">
        <div className="space-y-2">
          <Trophy className="w-8 h-8 text-purple-600 dark:text-purple-400 mx-auto" />
          <h4 className="text-sm font-serif font-semibold tracking-wider uppercase text-purple-800 dark:text-purple-300">Supreme Aggregation</h4>
          <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-xs mx-auto">
            Enjoy premium product access aggregated seamlessly across Myntra, AJIO Luxe, and private Instagram stores on one unified shelf.
          </p>
        </div>
        <div className="space-y-2">
          <ShieldCheck className="w-8 h-8 text-purple-600 dark:text-purple-400 mx-auto" />
          <h4 className="text-sm font-serif font-semibold tracking-wider uppercase text-purple-800 dark:text-purple-300">Quality Verified Atelier</h4>
          <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-xs mx-auto">
            Every fabric sample and fragrance bottle under StudySphere undergoes triple strict laboratory checking for pure organic certification.
          </p>
        </div>
        <div className="space-y-2">
          <Gift className="w-8 h-8 text-purple-600 dark:text-purple-400 mx-auto" />
          <h4 className="text-sm font-serif font-semibold tracking-wider uppercase text-purple-800 dark:text-purple-300">Luxurious Wrapping</h4>
          <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-xs mx-auto">
            Receive orders nestled in rich mulberry silk tissue linings and velvet storage chests, with a handwritten thank-you note.
          </p>
        </div>
      </section>

      {/* 6. Testimonials Layout */}
      <section className="mb-14 px-6 py-10 rounded-3xl bg-gradient-to-br from-pink-50/20 via-purple-50/10 to-[#FFF7FB]/40 dark:from-zinc-950 dark:to-zinc-900 border border-purple-100/10 dark:border-white/5">
        <div className="text-center mb-10">
          <span className="text-[10px] uppercase font-bold tracking-widest text-pink-600 dark:text-pink-300">Bespoke Satisfactions</span>
          <h3 className="text-xl font-serif font-bold text-slate-950 dark:text-white mt-1">Loved by Modern Queens</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6.5">
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm border border-purple-100/20 dark:border-white/5 text-left flex flex-col justify-between">
            <p className="text-xs leading-relaxed text-slate-650 dark:text-zinc-350 italic">
              "As a wedding planner, finding authentic Kashmiri Aari embroideries combined with Western silhouettes is incredibly stressful. StyleSphere aggregated both effortlessly! My Ritu Kumar saree arrived nested in custom tissue wrapper, smelling lightly of fresh jasmines!"
            </p>
            <div className="flex items-center gap-2.5 mt-5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-400 to-pink-300 flex items-center justify-center text-white font-serif font-bold text-xs shadow-inner">D</div>
              <div>
                <h5 className="text-xs font-serif font-medium text-slate-900 dark:text-white">Divya Sundaram</h5>
                <span className="text-[10px] text-slate-400">Chennai • Wedding Planner</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm border border-purple-100/20 dark:border-white/5 text-left flex flex-col justify-between">
            <p className="text-xs leading-relaxed text-slate-650 dark:text-zinc-350 italic">
              "The AI Stylist is insane. I just uploaded a prompt asking what coordinates with my silver block sandals under 5,000 INR for an Indian cocktail event, and it compiled a full multi-item look. Love how responsive this is!"
            </p>
            <div className="flex items-center gap-2.5 mt-5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-400 to-pink-300 flex items-center justify-center text-white font-serif font-bold text-xs shadow-inner">U</div>
              <div>
                <h5 className="text-xs font-serif font-medium text-slate-900 dark:text-white">Urvi Sen</h5>
                <span className="text-[10px] text-slate-400">Kolkata • Fashion Designer</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm border border-purple-100/20 dark:border-white/5 text-left flex flex-col justify-between">
            <p className="text-xs leading-relaxed text-slate-650 dark:text-zinc-350 italic">
              "Ordering from homegrown Instagram labels usually takes endless manual direct-messaging, payment confirmations, and delayed package delivery tracking. StyleSphere handles purchase checks and shipment tracking in one professional hub! Spectacular."
            </p>
            <div className="flex items-center gap-2.5 mt-5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-400 to-pink-300 flex items-center justify-center text-white font-serif font-bold text-xs shadow-inner">P</div>
              <div>
                <h5 className="text-xs font-serif font-medium text-slate-900 dark:text-white">Pooja Hegde</h5>
                <span className="text-[10px] text-slate-400">Mumbai • PR Executive</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Newsletter Section */}
      <section className="mb-14 rounded-3xl overflow-hidden bg-gradient-to-tr from-purple-900 to-pink-550 text-white py-12 px-6 md:px-12 relative">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl"></div>
        <div className="max-w-xl mx-auto text-center space-y-4">
          <Mail className="w-8 h-8 text-pink-300 mx-auto" strokeWidth={1.5} />
          <h3 className="text-xl md:text-2xl font-serif font-medium tracking-wide">Enter the Royal Circle</h3>
          <p className="text-xs text-purple-100">
            Subscribe to receive invitations to private boutique drops, 25% off high-luxury secret collections, and custom AI design trend reports.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="flex gap-2 max-w-md mx-auto pt-2">
            <input
              type="email"
              required
              disabled={newsLetterSuccess}
              placeholder="Enter your elegant email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-1 px-4.5 py-3 text-xs rounded-full bg-white/10 dark:bg-black/20 border border-white/20 outline-none text-white placeholder-purple-200 focus:ring-1 focus:ring-pink-300"
            />
            <button
              type="submit"
              disabled={newsLetterSuccess}
              className="px-6 py-3 rounded-full bg-pink-400 text-purple-900 hover:bg-pink-300 text-xs font-semibold"
            >
              Request Access
            </button>
          </form>

          {newsLetterSuccess && (
            <p className="text-xs text-pink-300 animate-fade-in font-serif font-semibold mt-2">
              ✨ Invitation request submitted successfully. Welcome to the StyleSphere high circle, queen!
            </p>
          )}
        </div>
      </section>

    </div>
  );
};
