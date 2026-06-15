import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, CreditCard, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Profile: React.FC = () => {
  const { userProfile, setUserProfile } = useApp();

  // Profile forms fields
  const [userName, setUserName] = useState(userProfile.name);
  const [userEmail, setUserEmail] = useState(userProfile.email);
  const [userPhone, setUserPhone] = useState(userProfile.phone);
  
  const [isSaved, setIsSaved] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setUserProfile({
      ...userProfile,
      name: userName,
      email: userEmail,
      phone: userPhone
    });
    setIsSaved(true);
    alert('Royal profile updated successfully inside StyleSphere directory! 👑');
    setTimeout(() => setIsSaved(false), 4000);
  };

  return (
    <div className="py-4 px-4 md:px-8 max-w-7xl mx-auto text-slate-800 dark:text-zinc-100 text-left">
      
      {/* Title */}
      <div className="mb-10">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-pink-600 dark:text-pink-305">Account Enclave</span>
        <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wide mt-1 text-slate-950 dark:text-white">
          My Royal Profile
        </h1>
        <p className="text-xs text-slate-400 mt-1">Manage designer details, nesting addresses, and saved payment profiles.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column Account Form (Column 7) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 luxury-shadow">
          <h3 className="font-serif font-semibold text-sm border-b border-purple-50 pb-3 mb-5 flex items-center gap-2">
            <User className="w-4.5 h-4.5 text-purple-600" /> Account Variables
          </h3>

          <form onSubmit={handleProfileSave} className="space-y-4">
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Couture Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  className="w-full text-xs p-3 pl-10 rounded-xl border border-purple-100 focus:outline-none focus:ring-1 focus:ring-purple-400"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
                <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-450" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Email Coordinates</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    className="w-full text-xs p-3 pl-10 rounded-xl border border-purple-100 focus:outline-none focus:ring-1 focus:ring-purple-400"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                  />
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-450" />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Telephone Contact</label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    className="w-full text-xs p-3 pl-10 rounded-xl border border-purple-100 focus:outline-none focus:ring-1 focus:ring-purple-400"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                  />
                  <Phone className="absolute left-3.5 top-3 w-4 h-4 text-slate-450" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="py-3 px-6 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-serif font-semibold shadow flex items-center justify-center gap-1.5 transform active:scale-98 transition-transform"
            >
              <Save className="w-4 h-4" /> Save Profile Coordinates
            </button>

            {isSaved && (
              <p className="text-xs text-emerald-600 font-semibold animate-fade-in font-serif">
                ✨ Success! Profile updates registered inside local memory vaults.
              </p>
            )}

          </form>
        </div>

        {/* Right columns Directories (Column Span 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Saved Addresses list */}
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-50/50 dark:border-white/5 luxury-shadow">
            <h3 className="font-serif font-semibold text-sm border-b border-purple-50 pb-2 mb-4 flex items-center gap-2">
              <MapPin className="w-4.5 h-4.5 text-pink-400" /> Saved Nesting Addresses ({userProfile.addresses.length})
            </h3>
            <div className="space-y-3">
              {userProfile.addresses.map((addr) => (
                <div key={addr.id} className="p-3.5 rounded-xl bg-purple-50/20 dark:bg-zinc-950/20 border border-purple-150/10 text-left relative font-sans">
                  <span className="absolute top-3 right-3 text-[9px] uppercase tracking-wider bg-white px-2 py-0.5 rounded shadow text-purple-700 font-bold border">
                    {addr.tag}
                  </span>
                  <h4 className="text-xs font-bold">{addr.fullName}</h4>
                  <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">{addr.addressLine}</p>
                  <p className="text-[10px] text-slate-500">{addr.city}, {addr.state} • {addr.postalCode}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Saved Payment Cards vault */}
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-50/50 dark:border-white/5 luxury-shadow">
            <h3 className="font-serif font-semibold text-sm border-b border-purple-50 pb-2 mb-4 flex items-center gap-2">
              <CreditCard className="w-4.5 h-4.5 text-purple-600" /> Digital Payment Vaults
            </h3>
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-purple-900 to-pink-500 text-white relative overflow-hidden font-sans shadow">
                <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/5 rounded-full"></div>
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-pink-200">Signature card</span>
                  <span className="text-[10px] font-bold">VISA</span>
                </div>
                <p className="text-xs tracking-widest font-mono">••••  ••••  ••••  8899</p>
                <div className="flex justify-between items-center mt-3 text-[10px] text-purple-100">
                  <span>MADHU VARSHINI V</span>
                  <span>12 / 30</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
