import React from 'react';
import { Eye, Bell, Globe, Moon, ShieldAlert, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import boutiqueBg from '../assets/images/boutique_portrait_bg_1781503306850.jpg';

export const Settings: React.FC = () => {
  const { 
    darkMode, 
    setDarkMode,
    bgOpacity,
    setBgOpacity,
    bgEnabled,
    setBgEnabled
  } = useApp();

  return (
    <div className="py-4 px-4 md:px-8 max-w-4xl mx-auto text-slate-800 dark:text-zinc-100 text-left">
      
      {/* Editorial Title */}
      <div className="mb-10">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-pink-600 dark:text-pink-305">Configuration Desk</span>
        <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wide mt-1 text-slate-950 dark:text-white">
          Boutique Settings
        </h1>
        <p className="text-xs text-slate-400 mt-1">Configure workspace themes, push coordinates, and currency indices.</p>
      </div>

      <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-purple-100/30 dark:border-white/5 luxury-shadow space-y-6">
        
        {/* Toggle Dark Mode */}
        <div className="flex items-center justify-between pb-4.5 border-b border-purple-50 dark:border-zinc-800/80">
          <div className="space-y-1">
            <h4 className="text-sm font-serif font-bold flex items-center gap-1.5 text-slate-905 dark:text-zinc-100">
              <Moon className="w-4.5 h-4.5 text-purple-600" /> Velvet Dark Theme
            </h4>
            <p className="text-[10.5px] text-slate-500">Sync with midnight shadows for an elegant, light-sensory shopping experience.</p>
          </div>
          
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              id="settings-darkmode-toggle"
              type="checkbox"
              checked={darkMode}
              onChange={(e) => setDarkMode(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-10 h-6 bg-purple-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
          </label>
        </div>

        {/* Boutique Background Customization */}
        <div className="flex flex-col pb-4.5 border-b border-purple-50 dark:border-zinc-800/80 gap-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h4 className="text-sm font-serif font-bold flex items-center gap-1.5">
                <Eye className="w-4.5 h-4.5 text-purple-600" /> Royal Silhouette Backdrop
              </h4>
              <p className="text-[10.5px] text-slate-500">Render the elegant signature silhouette with purple floral fill as the app's ambient background.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                id="settings-bgenabled-toggle"
                type="checkbox"
                checked={bgEnabled}
                onChange={(e) => setBgEnabled(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-10 h-6 bg-purple-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
            </label>
          </div>

          {bgEnabled && (
            <div className="p-4 bg-purple-50/10 dark:bg-zinc-950/25 border border-purple-100/5 dark:border-white/5 rounded-2xl space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] font-bold text-slate-600 dark:text-zinc-300 tracking-wider">
                  <span>BACKDROP AMBIENCE OPACITY INDEX</span>
                  <span className="font-mono">{Math.round(bgOpacity * 100)}%</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="1.0"
                  step="0.01"
                  value={bgOpacity}
                  onChange={(e) => setBgOpacity(parseFloat(e.target.value))}
                  className="w-full h-1 bg-purple-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
                <p className="text-[10px] text-slate-400">Lower for high content contrast, raise all the way to 100% to maximize the beautiful floral silhouette pattern.</p>
              </div>

              {/* Gorgeous Preview Frame */}
              <div className="flex gap-4 items-center">
                <div className="w-16 h-16 rounded-xl overflow-hidden border border-purple-100 dark:border-white/5 shadow-inner shrink-0">
                  <img 
                    src={boutiqueBg}
                    alt="Atelier Royal Silhouette"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-left text-[11px] text-slate-550 leading-relaxed">
                  <p className="font-serif font-bold text-purple-900 dark:text-purple-305">Atelier Royal Portrait Backdrop</p>
                  <p className="text-slate-400 text-[10.5px] mt-0.5">Aggregated signature vector watercolor piece featuring periwinkles and hydrangeas.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Currency select */}
        <div className="flex items-center justify-between pb-4.5 border-b border-purple-50 dark:border-zinc-800/80">
          <div className="space-y-1">
            <h4 className="text-sm font-serif font-bold flex items-center gap-1.5">
              <Globe className="w-4.5 h-4.5 text-purple-650" /> Currency Display Unit
            </h4>
            <p className="text-[10.5px] text-slate-500">Render price calculations in localized region tags.</p>
          </div>
          <select 
            id="currency-selection-settings"
            className="text-xs p-2 rounded-xl border outline-none bg-white font-sans font-bold"
            defaultValue="INR"
            onChange={() => alert('Currency calculation proxies are undergoing regional test runs. INR is standard.')}
          >
            <option value="INR">Indian Rupee (₹ INR)</option>
            <option value="USD">US Dollar ($ USD)</option>
            <option value="EUR">Euro (€ EUR)</option>
          </select>
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between pb-4.5 border-b border-purple-50 dark:border-zinc-800/80">
          <div className="space-y-1">
            <h4 className="text-sm font-serif font-bold flex items-center gap-1.5">
              <Bell className="w-4.5 h-4.5 text-pink-400" /> Push Alerts & Secrets
            </h4>
            <p className="text-[10.5px] text-slate-500">Receive flash updates on private Instagram boutique drops.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input id="push-alerts-toggle" type="checkbox" defaultChecked className="sr-only peer" />
            <div className="w-10 h-6 bg-purple-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
          </label>
        </div>

        {/* System frame permission status */}
        <div className="p-4 bg-purple-50/15 dark:bg-zinc-950/20 border border-purple-100/10 rounded-xl flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-purple-650 shrink-0 mt-0.5" />
          <div className="text-xs text-left leading-relaxed">
            <h5 className="font-bold text-purple-900 dark:text-purple-305 uppercase tracking-wider text-[9px]">Atelier System Diagnostics</h5>
            <p className="text-slate-500 dark:text-zinc-400 mt-1">This luxury applet operates securely inside an Isolated Sandboxed Frame environment. To experience uninterrupted instant checkout UPI, secure Google auth, and responsive support channels, we keep your diagnostic parameters entirely localized inside client cookies. Your secrets remain 100% private to you.</p>
          </div>
        </div>

      </div>

    </div>
  );
};
