import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, FileText } from 'lucide-react';

export const Contact: React.FC = () => {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userText, setUserText] = useState('');
  const [success, setSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim() || !userText.trim()) return;

    setSuccess(true);
    setUserName('');
    setUserEmail('');
    setUserText('');
    alert('Thank you, queen! Your custom dispatch coordinates have been registered. A boutique concierge representative will reach out shortly. 👑');
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="py-4 px-4 md:px-8 max-w-7xl mx-auto text-slate-800 dark:text-zinc-100 text-left">
      
      {/* Title */}
      <div className="mb-10">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-pink-600 dark:text-pink-305">Customer Sanctuary</span>
        <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wide mt-1 text-slate-950 dark:text-white">
          Contact StyleSphere Concierge
        </h1>
        <p className="text-xs text-slate-400 mt-1">Need help tracking raw silk items, altering measurements, or configuring UPI? Ask our support desk.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column info panels (Column 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-50 dark:border-white/5 luxury-shadow text-left space-y-5">
            <h3 className="font-serif font-bold text-sm text-purple-900 dark:text-purple-300 border-b pb-2">The StyleSphere Atelier</h3>
            
            <div className="flex items-start gap-4 text-xs text-slate-550 dark:text-zinc-400">
              <MapPin className="w-5 h-5 text-pink-400 shrink-0" />
              <div>
                <p className="font-bold text-slate-800 dark:text-zinc-200">Headquarter Boutique</p>
                <p className="leading-relaxed mt-0.5">StyleSphere Tower, Block D, Jubilee Hills Road No. 36, Hyderabad, India</p>
              </div>
            </div>

            <div className="flex items-start gap-4 text-xs text-slate-550 dark:text-zinc-400">
              <Phone className="w-5 h-5 text-pink-400 shrink-0" />
              <div>
                <p className="font-bold text-slate-800 dark:text-zinc-200">Princess Concierge Line</p>
                <p className="font-mono mt-0.5">1800-419-8999 (9:00 AM - 9:30 PM IST)</p>
              </div>
            </div>

            <div className="flex items-start gap-4 text-xs text-slate-550 dark:text-zinc-400">
              <Mail className="w-5 h-5 text-pink-400 shrink-0" />
              <div>
                <p className="font-bold text-slate-800 dark:text-zinc-200">Email Dispatch Coordinates</p>
                <p className="mt-0.5">concierge@stylesphere.in</p>
              </div>
            </div>
          </div>

          {/* FAQs panel */}
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-50 dark:border-white/5 luxury-shadow text-left space-y-4">
            <h3 className="font-serif font-bold text-xs uppercase tracking-wider text-slate-450 border-b pb-2">Frequent inquiries</h3>
            
            <div className="space-y-3.5 text-xs">
              <div>
                <p className="font-bold text-slate-700 dark:text-zinc-250 flex items-center gap-1.5 leading-tight">
                  <HelpCircle className="w-4 h-4 text-purple-650" /> What are the custom sizing rules?
                </p>
                <p className="text-[10.5px] text-slate-500 mt-1 leading-relaxed">Simply include a custom alteration request message under your dashboard or consult the AI master decorator.</p>
              </div>
              <div>
                <p className="font-bold text-slate-700 dark:text-zinc-250 flex items-center gap-1.5 leading-tight">
                  <HelpCircle className="w-4 h-4 text-purple-650" /> Is cash on delivery supported?
                </p>
                <p className="text-[10.5px] text-slate-500 mt-1 leading-relaxed">Yes, COD is accepted for all homegrown and mid-tier design sets. High-couture pieces require pre-settled cards.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right column Form (Column 7) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 luxury-shadow">
          <h3 className="font-serif font-semibold text-sm border-b border-purple-50 pb-3 mb-5 flex items-center gap-2">
            <FileText className="w-4.5 h-4.5 text-purple-600" /> Concierge Dispatch Request
          </h3>

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="Madhu Varshini"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-purple-100 bg-white"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-405 block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="madhu@example.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-purple-100 bg-white"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Inquiry / Dispatch alterations help</label>
              <textarea
                required
                rows={5}
                placeholder="Alteration requested, sizing help, payment checks..."
                value={userText}
                onChange={(e) => setUserText(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-purple-100 bg-white resize-none"
              />
            </div>

            <button
              type="submit"
              className="py-3.5 px-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-serif font-semibold text-xs shadow-md flex items-center justify-center gap-1.5 transform active:scale-98 transition-transform"
            >
              <Send className="w-4 h-4" /> Transmit Inquiries
            </button>

            {success && (
              <p className="text-xs text-emerald-600 font-semibold animate-fade-in font-serif mt-2">
                ✨ Successfully transmitted. Check your email inbox for responsive support coordinates within 3 hours.
              </p>
            )}

          </form>
        </div>

      </div>

    </div>
  );
};
