import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Camera, Film, ArrowRight, Sun, Moon, Zap, Aperture, Check, MapPin, Info } from 'lucide-react';

const LightVisualizer = ({ start, duration }) => {
  const end = start + duration;
  const hours = Array.from({ length: duration }, (_, i) => start + i);

  const getPhase = (h) => {
    // 24h logic
    if (h < 15) return { color: "bg-blue-50/10", label: "Natural", icon: Sun, text: "text-blue-200" };
    if (h >= 15 && h < 17) return { color: "bg-[#C6A688]", label: "Golden", icon: Aperture, text: "text-black font-bold" };
    if (h >= 17 && h < 18) return { color: "bg-blue-900", label: "Blue", icon: Moon, text: "text-white" };
    return { color: "bg-[#111]", label: "Flash", icon: Zap, text: "text-gray-500 border-l border-white/10" };
  };

  return (
    <div className="w-full mb-8 select-none">
      {/* Visual Bars */}
      <div className="flex h-16 md:h-24 w-full rounded-sm overflow-hidden border border-white/10">
        {hours.map((h, i) => {
          const phase = getPhase(h);
          const Icon = phase.icon;
          return (
            <motion.div 
              key={h}
              initial={{ height: 0 }}
              animate={{ height: "100%" }}
              transition={{ delay: i * 0.05 }}
              className={`flex-1 ${phase.color} relative group flex flex-col justify-end p-1 md:p-2 border-r border-white/5 last:border-0`}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 lg:top-2 lg:translate-y-0 opacity-50 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                 <Icon size={12} className={phase.text.includes('black') ? 'text-black' : 'text-white'} />
              </div>
              <span className={`text-[8px] uppercase tracking-widest font-mono text-center block ${phase.text}`}>
                {h}:00
              </span>
            </motion.div>
          );
        })}
      </div>
      
      {/* Legend */}
      <div className="flex justify-between items-center text-[9px] font-mono text-gray-500 mt-3 uppercase tracking-widest">
        <span>Start: {start}:00</span>
        <div className="flex gap-3">
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-[#C6A688]"></div> <span className="hidden sm:inline">Golden Hour</span></span>
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-blue-900"></div> <span className="hidden sm:inline">Blue Hour</span></span>
        </div>
        <span>End: {end}:00</span>
      </div>
    </div>
  );
};

// MAIN PAGE 
const Events = () => {
  const [startHour, setStartHour] = useState(13); // 1pm
  const [duration, setDuration] = useState(8);
  const [addons, setAddons] = useState([]);

  const baseRate = 450; 
  const addonPrices = { 'Second Shooter': 1200, 'Drone Coverage': 600, 'Film Photography': 800 };
  const total = (duration * baseRate) + addons.reduce((acc, curr) => acc + addonPrices[curr], 0);

  const toggleAddon = (item) => {
    setAddons(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  };

  return (
    
    <div className="h-[100dvh] bg-[#050505] text-white pt-20 flex flex-col lg:flex-row overflow-hidden">
      
      {/* Custom Scrollbar Styles */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; height: 16px; width: 16px; border-radius: 50%; background: #C6A688; margin-top: -6px; }
        input[type=range]::-webkit-slider-runnable-track { width: 100%; height: 4px; background: rgba(255,255,255,0.1); border-radius: 2px; }
      `}</style>

      {/* LEFT PANEL: SCROLLABLE CONTENT */}
      <div className="flex-1 overflow-y-auto no-scrollbar relative z-10 pb-32 lg:pb-0">
        <div className="p-6 md:p-12 lg:p-16 max-w-4xl mx-auto">
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            
            {/* Header */}
            <div className="mb-10">
                <span className="text-[#C6A688] uppercase tracking-[0.3em] text-[10px] font-bold block mb-4 flex items-center gap-2">
                    <MapPin size={12} /> Event Architect
                </span>
                <h1 className="font-serif text-4xl md:text-6xl mb-4 leading-none">
                  Curate Your <br/><span className="text-gray-600 italic">Timeline.</span>
                </h1>
                <p className="text-gray-400 text-sm font-light max-w-lg leading-relaxed">
                  Plan your coverage around the sun. Our system calculates the optimal lighting for your cinematic gallery.
                </p>
            </div>

            {/* SLIDERS */}
            <div className="space-y-8 mb-12 p-6 border border-white/5 bg-[#0a0a0a] rounded-sm">
              {/* Start Time */}
              <div className="group">
                <div className="flex justify-between mb-3 text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-gray-500">Kickoff Time</span>
                  <span className="text-white bg-white/10 px-2 py-1 rounded font-mono">{startHour}:00</span>
                </div>
                <input 
                  type="range" min="8" max="18" step="1" value={startHour} 
                  onChange={(e) => setStartHour(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>

              {/* Duration */}
              <div className="group">
                <div className="flex justify-between mb-3 text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-gray-500">Coverage Length</span>
                  <span className="text-[#C6A688]">{duration} Hours</span>
                </div>
                <input 
                  type="range" min="4" max="14" step="1" value={duration} 
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>
            </div>

            {/* MOBILE ONLY: LIGHT MAP (Shown here for flow) */}
            <div className="lg:hidden mb-12">
               <div className="flex items-center gap-2 mb-4 text-[#C6A688]">
                  <Info size={14} />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Light Analysis</span>
               </div>
               <LightVisualizer start={startHour} duration={duration} />
            </div>

            {/* 2. ADD-ONS GRID */}
            <div className="mb-8">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-6 block">Production Upgrades</span>
              <div className="grid grid-cols-1 gap-3">
                {['Second Shooter', 'Drone Coverage', 'Film Photography'].map((item) => (
                  <div 
                    key={item}
                    onClick={() => toggleAddon(item)}
                    className={`p-5 border transition-all duration-300 flex justify-between items-center group cursor-pointer active:scale-[0.98] ${
                      addons.includes(item) 
                      ? 'border-[#C6A688] bg-[#C6A688]/5' 
                      : 'border-white/5 bg-[#0a0a0a] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-full ${addons.includes(item) ? 'text-[#C6A688]' : 'text-gray-600'}`}>
                        {item === 'Second Shooter' && <Users size={18} />}
                        {item === 'Drone Coverage' && <Aperture size={18} />}
                        {item === 'Film Photography' && <Film size={18} />}
                      </div>
                      <div>
                        <h3 className={`font-serif text-lg ${addons.includes(item) ? 'text-white' : 'text-gray-400'}`}>{item}</h3>
                        <p className="text-[9px] text-gray-600 uppercase tracking-wider font-mono mt-1">
                          +${addonPrices[item]} Flat Fee
                        </p>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                      addons.includes(item) ? 'bg-[#C6A688] border-[#C6A688]' : 'border-gray-700'
                    }`}>
                      {addons.includes(item) && <Check size={10} className="text-black" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </motion.div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="lg:w-[480px] bg-[#080808] border-t lg:border-t-0 lg:border-l border-white/5 relative shadow-2xl z-30 flex flex-col">
        
        {/* DESKTOP ONLY: Full Visualizer Sidebar */}
        <div className="hidden lg:flex flex-col h-full">
            <div className="flex-1 p-10 overflow-y-auto bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-5">
                <div className="mb-8">
                    <h3 className="font-serif text-2xl text-white mb-1">Light Map</h3>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Circadian Analysis</p>
                </div>
                <LightVisualizer start={startHour} duration={duration} />
                <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/5">
                    <div className="bg-[#0a0a0a] p-4 border border-white/5">
                        <div className="text-2xl font-serif text-white mb-1">{(duration * 60) * 0.8}+</div>
                        <div className="text-[8px] text-gray-500 uppercase tracking-widest">Est. Deliverables</div>
                    </div>
                    <div className="bg-[#0a0a0a] p-4 border border-white/5">
                        <div className="text-2xl font-serif text-white mb-1">{addons.length + 1}</div>
                        <div className="text-[8px] text-gray-500 uppercase tracking-widest">Crew Size</div>
                    </div>
                </div>
            </div>
        </div>

        {/* FIXED FOOTER */}
        <div className="fixed bottom-0 left-0 w-full lg:static lg:w-auto p-6 md:p-8 border-t border-white/10 bg-[#080808] z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] safe-area-pb">
          <div className="flex justify-between items-end mb-4 md:mb-6">
            <div>
              <p className="text-[9px] text-gray-500 uppercase tracking-[0.2em] mb-1">Total Investment</p>
              <p className="text-[8px] md:text-[9px] text-gray-600 font-mono hidden md:block">*Travel fees excluded</p>
            </div>
            <AnimatePresence mode='wait'>
              <motion.p 
                key={total}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                className="text-4xl md:text-5xl font-serif text-[#C6A688] leading-none"
              >
                ${total.toLocaleString()}
              </motion.p>
            </AnimatePresence>
          </div>
          
          <button className="w-full py-4 md:py-5 bg-white text-black font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs hover:bg-[#C6A688] hover:text-white transition-all duration-300 flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(198,166,136,0.1)] active:scale-95">
            Secure Date <ArrowRight size={14} />
          </button>
        </div>

      </div>
    </div>
  );
};

export default Events;