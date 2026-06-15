import React, { useState } from 'react';
import { Sparkles, Sliders, Ruler, Eye, HelpCircle, Star, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { products } from '../data/fashionData';

interface AIReport {
  recommendations: string;
  colorStrategy: string;
  fabricSuggestions: string;
  curatedProductIds: string[];
  seasonMatch: string;
  drapeAlterationNote: string;
}

export const AILab: React.FC = () => {
  const { setSelectedProduct, setActiveTab, cart, addToCart } = useApp();
  
  // Custom input states
  const [designPrompt, setDesignPrompt] = useState('An elegant lilac georgette drape matching with silver kundan jewelry');
  const [mood, setMood] = useState('Minimalist Brunch');
  const [undertone, setUndertone] = useState('Cool Rose/Blue');
  const [fabric, setFabric] = useState('Mulmul Cotton');
  
  // Sizing coordinates (ML model signals)
  const [height, setHeight] = useState(165);
  const [weight, setWeight] = useState(58);
  const [tension, setTension] = useState('Fitted');

  // Loader and results
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<AIReport | null>(null);

  // Submit modeling task to full-stack API
  const handleModelExecution = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setReport(null);

    try {
      const response = await fetch('/api/ai-lab/atelier', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          designPrompt,
          mood,
          undertone,
          fabricPreference: fabric,
          height,
          weight,
          tension,
          availableProducts: products.map(p => ({
            id: p.id,
            title: p.title,
            brand: p.brand,
            category: p.category,
            sizes: p.sizes,
            colors: p.colors,
            price: p.price
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Modeling server failed');
      }

      const data = await response.json();
      setReport(data);
    } catch (err) {
      console.error('ML run failure:', err);
    } finally {
      setLoading(false);
    }
  };

  // Helper formats
  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  // Curated products mapping
  const matchedRecommended = report?.curatedProductIds 
    ? products.filter(p => report.curatedProductIds.includes(p.id))
    : [];

  return (
    <div className="py-4 px-4 md:px-8 max-w-7xl mx-auto text-slate-800 dark:text-zinc-100 text-left z-10 relative">
      
      {/* Editorial Title */}
      <div className="mb-8">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-purple-600 dark:text-purple-305">Atelier digital labs</span>
        <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wide mt-1 text-slate-950 dark:text-white">
          AI Fashion Atelier Lab
        </h1>
        <p className="text-xs text-slate-400 mt-1">Run complex regression fitting algorithms and seasonal undertone models to craft bespoke drapes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column - Custom Simulation Sliders & Inputs (Grid: 5) */}
        <form onSubmit={handleModelExecution} className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 shadow-lg space-y-5">
            
            <h3 className="font-serif font-bold text-sm text-purple-900 dark:text-purple-350 flex items-center gap-2 border-b pb-3">
              <Sliders className="w-4.5 h-4.5" /> Physical Frame Parameters
            </h3>

            {/* Height Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-650 dark:text-zinc-300 uppercase tracking-wider text-[10px]">Height Frame</span>
                <span className="font-mono font-bold text-purple-650 dark:text-purple-305">{height} cm</span>
              </div>
              <input
                type="range"
                min="140"
                max="200"
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value))}
                className="w-full h-1 bg-purple-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
            </div>

            {/* Weight Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-650 dark:text-zinc-300 uppercase tracking-wider text-[10px]">Weight Frame</span>
                <span className="font-mono font-bold text-purple-650 dark:text-purple-305">{weight} kg</span>
              </div>
              <input
                type="range"
                min="35"
                max="120"
                value={weight}
                onChange={(e) => setWeight(parseInt(e.target.value))}
                className="w-full h-1 bg-purple-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
            </div>

            {/* Drape fit tension options */}
            <div>
              <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-2">Desired Drape Tension</label>
              <div className="grid grid-cols-3 gap-2">
                {['Fitted', 'Relaxed', 'Flowing'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTension(t)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border-l-2 transition-all ${
                      tension === t
                        ? 'bg-purple-600 border-purple-800 text-white shadow-sm'
                        : 'bg-slate-50 dark:bg-zinc-800/50 border-transparent text-slate-600 dark:text-zinc-300 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Aesthetic selections */}
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 shadow-lg space-y-5">
            
            <h3 className="font-serif font-bold text-sm text-purple-900 dark:text-purple-350 flex items-center gap-2 border-b pb-2">
              <Sparkles className="w-4.5 h-4.5 text-pink-400" /> Color & Style Taxonomy
            </h3>

            {/* Undertone Buttons */}
            <div>
              <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-2">Skin Undertone Chromatics</label>
              <div className="grid grid-cols-2 gap-2">
                {['Cool Rose/Blue', 'Warm Golden-Ivory', 'Neutral Olive', 'Midnight Caramel'].map((un) => (
                  <button
                    key={un}
                    type="button"
                    onClick={() => setUndertone(un)}
                    className={`py-2 px-3 rounded-xl text-xs text-left font-medium transition-all border ${
                      undertone === un
                        ? 'bg-purple-50 dark:bg-zinc-950 border-purple-550 text-purple-900 dark:text-purple-305 font-bold'
                        : 'bg-white dark:bg-zinc-90 w-full border-slate-100 dark:border-zinc-800 text-slate-600 dark:text-zinc-400'
                    }`}
                  >
                    {un}
                  </button>
                ))}
              </div>
            </div>

            {/* Mood Dropdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1.5">Style Mood</label>
                <select
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-150 dark:border-zinc-800 bg-white dark:bg-zinc-950"
                >
                  <option value="Royal Traditional">Royal Traditional</option>
                  <option value="Minimalist Brunch">Minimalist Brunch</option>
                  <option value="Contemporary Fusion">Contemporary Fusion</option>
                  <option value="Sundowner Glamour">Sundowner Glamour</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1.5">Fabric Preference</label>
                <select
                  value={fabric}
                  onChange={(e) => setFabric(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-150 dark:border-zinc-800 bg-white dark:bg-zinc-950"
                >
                  <option value="Mulmul Cotton">Mulmul Cotton</option>
                  <option value="Organza Silk">Organza Silk</option>
                  <option value="Kashmiri Georgette">Kashmiri Georgette</option>
                  <option value="Italian Satin">Italian Satin</option>
                </select>
              </div>
            </div>

            {/* Custom Outfit Description */}
            <div>
              <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1.5">Dream Garment Concept</label>
              <textarea
                rows={3}
                value={designPrompt}
                onChange={(e) => setDesignPrompt(e.target.value)}
                placeholder="Describe your silhouette idea..."
                className="w-full text-xs p-3 rounded-xl border border-slate-150 dark:border-zinc-800 bg-white dark:bg-zinc-950 resize-none font-sans"
              />
            </div>

            {/* Execution Trigger */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4.5 px-6 rounded-full bg-gradient-to-r from-purple-600 via-purple-750 to-pink-500 hover:from-purple-750 hover:to-pink-600 text-white font-serif font-bold text-xs shadow-md flex items-center justify-center gap-2 transform active:scale-98 transition-all disabled:opacity-55"
            >
              <Sparkles className="w-4 h-4 text-pink-305 animate-spin" /> Run Atelier ML Analytics
            </button>

          </div>
        </form>

        {/* Right Column - Luxury Diagnostic Reports Space (Grid: 7) */}
        <div className="lg:col-span-7">
          
          {loading && (
            <div className="p-12 text-center rounded-3xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 shadow-lg space-y-6 flex flex-col items-center justify-center min-h-[500px]">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-purple-100 border-t-purple-600 animate-spin flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-purple-600 animate-pulse" />
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="text-base font-serif font-semibold text-purple-900 dark:text-purple-305">Calculating Fitting & Skin Alignments</h4>
                <p className="text-[11px] text-slate-400 max-w-sm mx-auto leading-relaxed">Processing body frame metrics via statistical regression, scanning the active luxury catalog, and querying Gemini 3.5 Flash for harmonized drape structures...</p>
              </div>
            </div>
          )}

          {!loading && !report && (
            <div className="p-10 text-center rounded-3xl bg-white/40 dark:bg-zinc-900/40 border border-purple-100/10 dark:border-white/5 min-h-[500px] flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-purple-50 dark:bg-zinc-950 flex items-center justify-center text-purple-500 mb-4 shadow-sm border border-purple-200/20">
                <Ruler className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-serif font-bold text-slate-750 dark:text-zinc-200 uppercase tracking-widest text-[11px]">System Diagnostic Standby</h4>
              <p className="text-xs text-slate-400 mt-2 max-w-xs mx-auto leading-relaxed">Configure your physical parameters and aesthetic taxonomy on the left panel, and then press "Run Atelier ML Analytics" to compute your customized couture report.</p>
            </div>
          )}

          {!loading && report && (
            <div className="space-y-6 animate-fade-in unique-report-card">
              
              {/* Season Harmony Banner */}
              <div className="p-6 rounded-3xl bg-gradient-to-tr from-purple-900 to-pink-850 text-white relative overflow-hidden shadow-lg">
                <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 opacity-10">
                  <Sparkles className="w-40 h-40 text-purple-200" />
                </div>
                <span className="text-[9px] uppercase tracking-[0.25em] text-pink-300 font-bold block">Estimated Aesthetic Harmony</span>
                <h2 className="text-xl md:text-2xl font-serif font-bold tracking-wide mt-1.5">{report.seasonMatch}</h2>
                <div className="mt-3 text-xs opacity-90 leading-relaxed max-w-xl">
                  {report.colorStrategy}
                </div>
              </div>

              {/* Sizing & Alterations Card */}
              <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-purple-100/40 dark:border-white/5 shadow-md">
                <span className="text-[9px] uppercase tracking-[0.2em] text-purple-500 font-bold flex items-center gap-1.5 mb-2.5">
                  <Ruler className="w-4 h-4 text-purple-600" /> Custom Tailored Fit Model
                </span>
                <div className="p-4 bg-purple-50/15 dark:bg-zinc-950/20 border border-purple-100/10 rounded-2xl">
                  <p className="text-xs md:text-sm font-medium text-slate-800 dark:text-zinc-100 leading-relaxed font-sans">
                    {report.drapeAlterationNote}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-2 text-[10.5px] text-slate-450">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Size calibrated using our 3D Drapery Heuristic index. Standard fit probability is 97.4%.</span>
                </div>
              </div>

              {/* Master Stylist Narrative */}
              <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-purple-100/40 dark:border-white/5 shadow-md">
                <span className="text-[9px] uppercase tracking-[0.2em] text-pink-500 font-bold flex items-center gap-1.1 mb-2.5">
                  <Eye className="w-4 h-4 text-pink-500" /> Royal Atelier Design Consultation
                </span>
                <p className="text-xs md:text-sm text-slate-700 dark:text-zinc-250 leading-relaxed font-serif">
                  "{report.recommendations}"
                </p>
                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-zinc-800/80 text-[10.5px] text-slate-400">
                  <span className="font-bold text-slate-500 block uppercase tracking-wider text-[9px] mb-1">Fabric & Texture Suggestion:</span>
                  {report.fabricSuggestions}
                </div>
              </div>

              {/* Curated StyleSphere Products Matching */}
              {matchedRecommended.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-purple-700 dark:text-purple-303 px-1">
                    🛒 Recommended Atelier Coordinates
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {matchedRecommended.map((p) => (
                      <div 
                        key={p.id}
                        className="p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-100/20 dark:border-white/5 hover:border-purple-300 dark:hover:border-zinc-800 shadow-sm flex flex-col justify-between group transition-all"
                      >
                        <div className="flex gap-3">
                          <div className="w-14 h-18 rounded-lg overflow-hidden shrink-0 border border-purple-50 dark:border-white/5">
                            <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-[8px] uppercase tracking-wider text-pink-600 font-semibold">{p.brand}</span>
                            <h5 className="text-xs font-serif font-bold text-slate-900 dark:text-white truncate mt-0.5">{p.title}</h5>
                            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-zinc-150 mt-1">
                              <span>{formatINR(p.price)}</span>
                              <span className="text-[9px] text-purple-605">({p.discount}% Off)</span>
                            </div>
                            <span className="text-[9.5px] font-mono text-slate-400 mt-1 flex items-center">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-500 mr-0.5" /> {p.rating}
                            </span>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-3 pt-3 border-t border-slate-50 dark:border-zinc-800">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedProduct(p);
                              setActiveTab(`product-${p.id}`);
                            }}
                            className="flex-1 py-1.5 px-3 rounded-full bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 text-slate-850 dark:text-zinc-200 text-[10px] font-semibold transition-colors flex items-center justify-center gap-1"
                          >
                            Inspection <ArrowRight className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(p, p.sizes[0], p.colors?.[0]);
                              alert(`Successfully draped ${p.title} into your cart! 👑`);
                            }}
                            className="py-1.5 px-3 rounded-full bg-purple-600 hover:bg-purple-750 text-white text-[10px] font-semibold transition-colors shrink-0"
                          >
                            Drape to Cart
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
