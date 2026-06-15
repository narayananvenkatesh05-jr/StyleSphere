import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, Sparkle, User, ArrowRight, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { products } from '../data/fashionData';

export const AIStylist: React.FC = () => {
  const { aiMessages, askStylist, aiLoading, setActiveTab, setSelectedProduct } = useApp();
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Suggested questions
  const samplePrompts = [
    { text: '💃 Fusion Look', query: 'Help me style an elegant fusion look for a luxury resort sundowner party using our collection!' },
    { text: '🧴 Dewy Cosmetics', query: 'Suggest a simple skincare routine and makeup palettes for a glass-skin, dewy model look.' },
    { text: '🛍️ Juttis Pairing', query: 'What is the absolute best garment pairing for our Pastels and Pop Zardozi Juttis?' },
    { text: '💍 Royal Wedding Saree', query: 'I am styling for a formal family wedding. I want a royal saree selection with complementary pearls.' }
  ];

  // Auto seed and execute if user redirected from a product details consult button
  useEffect(() => {
    const seed = localStorage.getItem('stylesphere_consult_seed');
    if (seed) {
      localStorage.removeItem('stylesphere_consult_seed');
      setInputText(seed);
      // Auto submit
      askStylist(seed);
    }
  }, []);

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages, aiLoading]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || aiLoading) return;
    askStylist(inputText.trim());
    setInputText('');
  };

  const handleSampleClick = (query: string) => {
    if (aiLoading) return;
    askStylist(query);
  };

  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  // Find matching product files to render card triggers inside the messages bubble
  const renderProductSuggestions = (productIds: string[]) => {
    if (!productIds || productIds.length === 0) return null;
    
    const matched = products.filter((p) => productIds.includes(p.id));
    if (matched.length === 0) return null;

    return (
      <div className="mt-4 pt-3.5 border-t border-purple-200/25 dark:border-white/5">
        <span className="text-[9px] uppercase tracking-wider text-purple-700 dark:text-purple-300 font-bold block mb-2">
          ✨ Suggested StyleSphere Pieces
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {matched.map((p) => (
            <div 
              key={p.id}
              onClick={() => {
                setSelectedProduct(p);
                setActiveTab(`product-${p.id}`);
              }}
              className="flex items-center gap-2.5 p-2 rounded-xl bg-white/60 dark:bg-zinc-950/40 border border-purple-100/15 dark:border-white/5 cursor-pointer hover:bg-white dark:hover:bg-zinc-950/80 transition-all group scale-98 hover:scale-100"
            >
              <div className="w-10 h-13 rounded-lg overflow-hidden shrink-0">
                <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 truncate">
                <span className="text-[8px] uppercase tracking-wider text-pink-600 block">{p.brand}</span>
                <h4 className="text-xs font-medium text-slate-800 dark:text-zinc-200 truncate group-hover:text-purple-600 dark:group-hover:text-purple-350">{p.title}</h4>
                <div className="flex items-center justify-between text-xs mt-0.5">
                  <span className="font-bold text-slate-800 dark:text-zinc-200">{formatINR(p.price)}</span>
                  <span className="text-[9px] text-amber-500 font-bold flex items-center">
                    <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-550 mr-0.5" /> {p.rating}
                  </span>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-purple-450 group-hover:translate-x-0.5 transition-transform" />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-4 px-4 md:px-8 flex flex-col h-[calc(100vh-140px)]">
      
      {/* Title Header */}
      <div className="pb-4 border-b border-purple-100/30 dark:border-zinc-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-400 text-white flex items-center justify-center shadow">
          <Sparkles className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <h1 className="text-lg md:text-xl font-serif font-semibold text-slate-950 dark:text-white">
            Personal AI Stylist Assistant
          </h1>
          <p className="text-[10px] text-slate-400 leading-none">Powered by Gemini 3.5 Flash Model • Royal Fashion Guru</p>
        </div>
      </div>

      {/* Conversations scroll space */}
      <div className="flex-1 overflow-y-auto py-5 space-y-4 pr-1">
        {aiMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          
          return (
            <div 
              key={msg.id} 
              className={`flex items-start gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
            >
              {/* Avatar Icon */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                isUser 
                  ? 'bg-purple-100 text-purple-700' 
                  : 'bg-purple-600 text-white shadow'
              }`}>
                {isUser ? <User className="w-4.5 h-4.5" /> : <Sparklet className="w-4 h-4 text-purple-100" />}
              </div>

              {/* Message Body Speech bubble */}
              <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                isUser 
                  ? 'bg-purple-600 text-white rounded-tr-none shadow-sm' 
                  : 'glass-panel text-slate-800 dark:text-zinc-150 rounded-tl-none border border-purple-100/20 dark:border-white/10'
              }`}>
                <p className="font-sans whitespace-pre-line">{msg.text}</p>
                
                {/* Custom products recommendation previews */}
                {!isUser && msg.suggestedProductIds && renderProductSuggestions(msg.suggestedProductIds)}

              </div>
            </div>
          );
        })}

        {/* Loading Spinner bubble */}
        {aiLoading && (
          <div className="flex items-center gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center animate-spin">
              <Sparklet className="w-4 h-4" />
            </div>
            <div className="p-4 rounded-2xl bg-purple-50/50 dark:bg-zinc-900 border border-purple-200/10 dark:border-white/5 text-xs text-purple-600 dark:text-purple-305 tracking-wide flex items-center gap-2">
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce [animation-delay:0.4s]"></span>
              </span>
              Stylist is consulting the royal fabrics catalog...
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Suggested prompts blocks */}
      {aiMessages.length === 1 && (
        <div className="mb-4">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-2 text-center">
            Tap some inspiration to consult your designer:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSampleClick(p.query)}
                className="p-2.5 rounded-xl border border-purple-100 dark:border-zinc-850 hover:border-purple-400 bg-white/40 dark:bg-zinc-900/50 hover:bg-purple-50/50 dark:hover:bg-zinc-800 text-[11px] text-left text-slate-705 dark:text-zinc-300 font-medium leading-tight shadow-sm"
              >
                {p.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Form inputs segment */}
      <form onSubmit={handleSend} className="relative mt-auto border-t border-purple-100/20 dark:border-zinc-800 pt-3 flex gap-2">
        <input
          id="stylist-chat-input"
          type="text"
          disabled={aiLoading}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask stylist for matching sarees, skincare, brunch coordinations..."
          className="flex-1 p-3.5 pr-13 bg-white/80 dark:bg-zinc-900 text-slate-850 dark:text-zinc-100 text-xs sm:text-sm rounded-full border border-purple-100 dark:border-zinc-800 focus:outline-none focus:ring-1 focus:ring-purple-400 shadow-inner"
        />
        <button
          type="submit"
          disabled={aiLoading || !inputText.trim()}
          className="p-3.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:from-purple-700 hover:to-pink-600 focus:ring-2 focus:ring-purple-300 shadow leading-none disabled:opacity-50 disabled:cursor-not-allowed group"
          title="Send styling request"
        >
          <Send className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </form>

    </div>
  );
};

// Help helper icon component
const Sparklet = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M12 2l2.4 6.6 6.6 2.4-6.6 2.4-2.4 6.6-2.4-6.6-6.6-2.4 6.6-2.4z" />
  </svg>
);
