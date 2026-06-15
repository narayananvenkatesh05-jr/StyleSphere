import React, { useState, useEffect } from 'react';
import { SlidersHorizontal, ArrowUpDown, Star, ShieldCheck, ShoppingCart, RefreshCw, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { products } from '../data/fashionData';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';

interface CategoryViewProps {
  categoryKey: string; // 'women', 'beauty', 'accessories', 'footwear', 'bags', 'hair-accessories', 'jewellery', 'luxury'
  onQuickView: (product: Product) => void;
}

export const CategoryView: React.FC<CategoryViewProps> = ({ categoryKey, onQuickView }) => {
  const { searchQuery, setSearchQuery } = useApp();

  // Filter States
  const [selectedSub, setSelectedSub] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [onlyLuxury, setOnlyLuxury] = useState(categoryKey === 'luxury');
  const [maxPrice, setMaxPrice] = useState(25000);
  const [sortBy, setSortBy] = useState<'rating' | 'price-asc' | 'price-desc' | 'discount'>('rating');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync category state updates
  useEffect(() => {
    setSelectedSub(null);
    setSelectedBrand(null);
    setOnlyLuxury(categoryKey === 'luxury');
    setMaxPrice(categoryKey === 'luxury' || categoryKey === 'women' ? 25000 : 8000);
  }, [categoryKey]);

  // Double check our active category mapping
  const categoryLabelMap: Record<string, string> = {
    'women': "Women's Collection",
    'beauty': 'Beauty & Skincare Bar',
    'accessories': 'High-Fashion Accessories',
    'footwear': 'Handcrafted Footwear',
    'bags': 'Designer Handbags & Clutches',
    'hair-accessories': 'Bespoke Hair Accessories',
    'jewellery': 'Heritage Kundan & Pearls',
    'luxury': 'Private Imperial Luxury'
  };

  // 1. Core Filtration logic
  const filteredProducts = products.filter((p) => {
    // Category check
    if (categoryKey === 'luxury') {
      if (!p.isLuxury) return false;
    } else if (p.category !== categoryKey) {
      return false;
    }

    // Subcategory check
    if (selectedSub && p.subCategory !== selectedSub) return false;

    // Brand check
    if (selectedBrand && p.brand !== selectedBrand) return false;

    // Luxury check
    if (onlyLuxury && !p.isLuxury) return false;

    // Price query
    if (p.price > maxPrice) return false;

    // Search query check
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const inTitle = p.title.toLowerCase().includes(q);
      const inBrand = p.brand.toLowerCase().includes(q);
      const inTags = p.tags.some(t => t.toLowerCase().includes(q));
      const inSub = p.subCategory?.toLowerCase().includes(q);
      if (!inTitle && !inBrand && !inTags && !inSub) return false;
    }

    return true;
  });

  // 2. Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'discount') return b.discount - a.discount;
    return 0;
  });

  // 3. Dynamic Filter Metadata Collection (Extract only active filters related to current dataset)
  const availableSubCategories = Array.from(
    new Set(
      products
        .filter(p => categoryKey === 'luxury' ? p.isLuxury : p.category === categoryKey)
        .map(p => p.subCategory)
        .filter((sub): sub is string => !!sub)
    )
  );

  const availableBrands = Array.from(
    new Set(
      products
        .filter(p => categoryKey === 'luxury' ? p.isLuxury : p.category === categoryKey)
        .map(p => p.brand)
    )
  );

  const handleResetFilters = () => {
    setSelectedSub(null);
    setSelectedBrand(null);
    setOnlyLuxury(categoryKey === 'luxury');
    setMaxPrice(categoryKey === 'luxury' || categoryKey === 'women' ? 25000 : 8000);
    setSortBy('rating');
    setSearchQuery('');
  };

  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="py-4 px-4 md:px-8 text-slate-800 dark:text-zinc-100 max-w-7xl mx-auto">
      
      {/* 1. Category Title Banner */}
      <div className="mb-8 p-6 md:p-8 rounded-3xl bg-gradient-to-r from-purple-150/40 via-pink-50/20 to-white dark:from-zinc-900/60 dark:to-zinc-900 border border-purple-100/10 dark:border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-pink-600 dark:text-pink-300">StyleSphere Boutique</span>
          <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wide mt-1 text-slate-950 dark:text-white">
            {categoryLabelMap[categoryKey] || 'Boutique Collection'}
          </h1>
          <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-purple-500" />
            Showing {sortedProducts.length} curated luxury pieces matching your style.
          </p>
        </div>

        {/* Global Reset Button */}
        {(selectedSub || selectedBrand || searchQuery || onlyLuxury) && (
          <button
            onClick={handleResetFilters}
            className="self-start md:self-auto py-2 px-4 rounded-full border border-dashed border-purple-250 text-xs font-semibold text-purple-700 dark:text-purple-300 hover:border-purple-500 transition-all flex items-center gap-1.5 active:scale-95"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Filters
          </button>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* 2. Side Filter Panel (Desktop visible) */}
        <aside className="hidden lg:block w-64 shrink-0 space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/10 luxury-shadow space-y-6 text-left">
            <h3 className="font-serif font-medium text-sm text-slate-950 dark:text-white border-b border-purple-50 pb-2 mb-4">
              Filter Options
            </h3>

            {/* Custom Subection Tags */}
            {availableSubCategories.length > 0 && (
              <div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-2.5">Category Silt</span>
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => setSelectedSub(null)}
                    className={`text-left text-xs px-2.5 py-1.5 rounded-lg border transition-colors ${
                      selectedSub === null 
                        ? 'bg-purple-50 dark:bg-purple-950/45 text-purple-700 dark:text-purple-300 font-semibold border-purple-200' 
                        : 'border-transparent text-slate-550 dark:text-zinc-400 hover:bg-purple-50/30'
                    }`}
                  >
                    All Types
                  </button>
                  {availableSubCategories.map((sub) => (
                    <button
                      key={sub}
                      onClick={() => setSelectedSub(sub)}
                      className={`text-left text-xs px-2.5 py-1.5 rounded-lg border transition-colors ${
                        selectedSub === sub 
                          ? 'bg-purple-55 dark:bg-purple-950/45 text-purple-700 dark:text-purple-300 font-semibold border-purple-200' 
                          : 'border-transparent text-slate-550 dark:text-zinc-400 hover:bg-purple-50/30'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Custom Brand Selections */}
            {availableBrands.length > 0 && (
              <div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-2.5">Heritage Label</span>
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => setSelectedBrand(null)}
                    className={`text-left text-xs px-2.5 py-1.5 rounded-lg border transition-colors ${
                      selectedBrand === null 
                        ? 'bg-purple-50 dark:bg-purple-950/45 text-purple-700 dark:text-purple-300 font-semibold border-purple-200' 
                        : 'border-transparent text-slate-550 dark:text-zinc-400 hover:bg-purple-50/30'
                    }`}
                  >
                    All Labels
                  </button>
                  {availableBrands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`text-left text-xs px-2.5 py-1.5 rounded-lg border transition-colors ${
                        selectedBrand === brand 
                          ? 'bg-purple-55 dark:bg-purple-950/45 text-purple-700 dark:text-purple-300 font-semibold border-purple-200' 
                          : 'border-transparent text-slate-550 dark:text-zinc-400 hover:bg-purple-50/30'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Price Slider */}
            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-2.5">Pricing Threshold</span>
              <input
                id="price-range-slider-desktop"
                type="range"
                min="500"
                max={categoryKey === 'luxury' || categoryKey === 'women' ? "25000" : "8000"}
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-purple-600 mb-2 cursor-pointer h-1 rounded bg-purple-100"
              />
              <div className="flex justify-between text-[11px] font-mono text-purple-600 dark:text-purple-400 font-bold">
                <span>Free</span>
                <span>{formatINR(maxPrice)}</span>
              </div>
            </div>

            {/* Private Luxury Filter */}
            {categoryKey !== 'luxury' && (
              <div className="flex items-center justify-between pt-4 border-t border-purple-50/50 dark:border-zinc-800">
                <span className="text-xs text-slate-650 dark:text-zinc-400 font-medium">Luxe Atelier Only</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    id="luxe-toggle-desktop"
                    type="checkbox"
                    checked={onlyLuxury}
                    onChange={(e) => setOnlyLuxury(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-6 bg-purple-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
                </label>
              </div>
            )}

          </div>
        </aside>

        {/* 3. Products Panel */}
        <div className="flex-1">
          
          {/* Header Controls (Sort by, Mobile Filter Toggle) */}
          <div className="mb-6 flex flex-wrap gap-4 items-center justify-between text-left">
            
            {/* Sorting controls */}
            <div className="flex items-center gap-2 relative">
              <span className="text-xs text-slate-400 flex items-center gap-1.5">
                <ArrowUpDown className="w-4 h-4 text-purple-400" /> Sort By:
              </span>
              <select
                id="sorting-select-controller"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-xs p-2 rounded-xl bg-white dark:bg-zinc-900 border border-purple-105/30 dark:border-white/10 outline-none text-purple-900 dark:text-purple-300 focus:ring-1 focus:ring-purple-400"
              >
                <option value="rating">Royal Ratings (High to Low)</option>
                <option value="price-asc">Price: Low to Royal</option>
                <option value="price-desc">Price: Royal to Low</option>
                <option value="discount">Highest Designer Discounts</option>
              </select>
            </div>

            {/* Mobile filter buttons */}
            <button
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden flex items-center gap-1.5 py-2 px-4 rounded-xl border border-purple-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-purple-750 dark:text-purple-300 hover:border-purple-400 active:scale-95"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
          </div>

          {/* Core products render grid */}
          {sortedProducts.length === 0 ? (
            <div className="p-12 text-center rounded-3xl border-2 border-dashed border-purple-100 dark:border-zinc-800 bg-purple-50/10 dark:bg-zinc-950/10">
              <span className="text-3xl">👗</span>
              <h3 className="text-md font-serif font-semibold text-slate-800 dark:text-zinc-200 mt-3">No Outfits Left on this Hanger</h3>
              <p className="text-xs text-slate-450 mt-1 max-w-sm mx-auto">There are no designer pieces matching your active combination of brand, pricing, or search metrics. Try clearing criteria!</p>
              <button
                onClick={handleResetFilters}
                className="mt-4 py-2 px-5 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-serif font-medium shadow"
              >
                Clear Styling Criteria
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {sortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          )}

        </div>

      </div>

      {/* 4. Mobile Drawer Filter Panel */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-55 flex justify-end bg-purple-950/40 backdrop-blur-xs transition-opacity lg:hidden">
          
          <div className="w-80 h-full bg-white dark:bg-zinc-900 p-6 flex flex-col justify-between overflow-y-auto">
            
            <div className="space-y-6 text-left">
              <div className="flex items-center justify-between pb-3 border-b border-purple-100/20 dark:border-white/5">
                <h3 className="font-serif font-semibold text-sm">Refine Closet</h3>
                <button 
                  onClick={() => setShowMobileFilters(false)}
                  className="p-1 rounded-full hover:bg-purple-50 dark:hover:bg-zinc-800 text-slate-400"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Mobile Subs */}
              {availableSubCategories.length > 0 && (
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-2">Category</span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedSub(null)}
                      className={`text-xs px-3 py-1.5 rounded-full border ${
                        selectedSub === null ? 'bg-purple-600 text-white border-purple-600' : 'border-purple-100 dark:border-zinc-800'
                      }`}
                    >
                      All
                    </button>
                    {availableSubCategories.map((sub) => (
                      <button
                        key={sub}
                        onClick={() => setSelectedSub(sub)}
                        className={`text-xs px-3 py-1.5 rounded-full border ${
                          selectedSub === sub ? 'bg-purple-600 text-white border-purple-600' : 'border-purple-100 dark:border-zinc-800'
                        }`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Mobile Brands */}
              {availableBrands.length > 0 && (
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-2">Labels</span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedBrand(null)}
                      className={`text-xs px-3 py-1.5 rounded-full border ${
                        selectedBrand === null ? 'bg-purple-600 text-white border-purple-600' : 'border-purple-100 dark:border-zinc-800'
                      }`}
                    >
                      All
                    </button>
                    {availableBrands.map((b) => (
                      <button
                        key={b}
                        onClick={() => setSelectedBrand(b)}
                        className={`text-xs px-3 py-1.5 rounded-full border ${
                          selectedBrand === b ? 'bg-purple-600 text-white border-purple-600' : 'border-purple-100 dark:border-zinc-800'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Mobile Prices */}
              <div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-2">Price Threshold</span>
                <input
                  id="price-range-slider-mobile"
                  type="range"
                  min="500"
                  max={categoryKey === 'luxury' || categoryKey === 'women' ? "25000" : "8000"}
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-purple-600 h-1 bg-purple-100 rounded"
                />
                <div className="flex justify-between text-xs font-bold text-purple-650 mt-1">
                  <span>Free</span>
                  <span>{formatINR(maxPrice)}</span>
                </div>
              </div>

              {categoryKey !== 'luxury' && (
                <div className="flex items-center justify-between pt-4 border-t border-purple-50/50 dark:border-zinc-800">
                  <span className="text-xs text-slate-650">Luxe Ateliers Only</span>
                  <input
                    id="luxe-toggle-mobile"
                    type="checkbox"
                    checked={onlyLuxury}
                    onChange={(e) => setOnlyLuxury(e.target.checked)}
                    className="accent-purple-600"
                  />
                </div>
              )}

            </div>

            <button
              onClick={() => setShowMobileFilters(false)}
              className="w-full py-3.5 mt-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white text-xs font-serif font-semibold shadow"
            >
              Apply Filter Metrics
            </button>

          </div>

        </div>
      )}

    </div>
  );
};
