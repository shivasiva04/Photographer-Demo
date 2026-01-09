import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Star, Briefcase, Zap, Crown, LayoutGrid, Film, ArrowRight, Lock } from 'lucide-react';

// ASSET SIMULATOR 
const AssetSimulator = ({ plan }) => {
  const configs = {
    essential: { images: 15, reels: 3, color: "bg-white/20" },
    campaign: { images: 40, reels: 8, color: "bg-[#C6A688]" },
  };

  const current = configs[plan];

  return (
    <div className="w-full h-auto min-h-[320px] lg:h-full bg-[#111] border border-white/5 p-6 md:p-8 relative overflow-hidden flex flex-col justify-between transition-all duration-500 rounded-sm">
      
      {/* 1. HEADER */}
      <div className="flex flex-row justify-between items-center mb-6 z-10 w-full border-b border-white/5 pb-4">
        <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500">/// Asset Yield</span>
        
        {/* Legend */}
        <div className="flex gap-3 text-[9px] md:text-xs font-bold text-white">
            <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-[#C6A688] rounded-full"></div> Photos</span>
            <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 border border-white/50 rounded-full"></div> Reels</span>
        </div>
      </div>

      {/* 2. THE VISUAL GRID (Middle - Fills Space) */}
      <div className="flex-1 w-full relative z-10 mb-4">
        <div className="grid grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-1 auto-rows-min">
            <AnimatePresence mode='wait'>
                {/* Render Photos */}
                {[...Array(current.images)].map((_, i) => (
                    <motion.div 
                        key={`img-${i}`}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ delay: i * 0.01 }}
                        className={`aspect-square ${current.color} opacity-80 rounded-[1px]`}
                    />
                ))}
                {/* Render Reels (Taller) */}
                {[...Array(current.reels)].map((_, i) => (
                    <motion.div 
                        key={`reel-${i}`}
                        initial={{ scaleY: 0, opacity: 0 }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        exit={{ scaleY: 0, opacity: 0 }}
                        transition={{ delay: 0.2 + (i * 0.05) }}
                        className="aspect-[9/16] border border-white/30 rounded-[1px] col-span-1 row-span-2"
                    />
                ))}
            </AnimatePresence>
        </div>
      </div>

      {/* 3. FOOTER HUD (Bottom Aligned) */}
      <div className="w-full z-10 pt-2 flex justify-between items-center text-[#C6A688]">
         <span className="text-[9px] md:text-[10px] font-mono">TOTAL OUTPUT</span>
         <span className="text-sm font-serif font-bold">{current.images + current.reels} FILES</span>
      </div>
      
      {/* Noise Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>
    </div>
  );
};

// MAIN PAGE 
const Retainer = () => {
  const [billing, setBilling] = useState('monthly');
  const [activePlan, setActivePlan] = useState('campaign');

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-20 overflow-x-hidden">
      
      {/* 1. HEADER SECTION */}
      <div className="px-6 md:px-12 mb-12 lg:mb-20">
        <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-8 lg:gap-12 items-end">
            <div>
                <span className="text-[#C6A688] text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
                    Partnership Program
                </span>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl leading-[0.95] md:leading-[0.9]">
                    Visual <br/> <span className="text-gray-500 italic">Consistency.</span>
                </h1>
            </div>
            <div className="pb-2">
                <p className="text-gray-400 text-sm md:text-lg font-light max-w-xl leading-relaxed">
                    Secure priority access. We act as your internal production house, delivering a steady stream of high-end assets.
                </p>
            </div>
        </div>
      </div>

      {/* 2. THE CONTROLLER GRID */}
      <div className="px-4 md:px-12">
        <div className="max-w-[1600px] mx-auto grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            
            {/*  LEFT COLUMN: PRICING */}
            <div className="lg:col-span-5 flex flex-col gap-4">
                
                {/* Billing Toggle */}
                <div className="flex items-center gap-4 md:gap-6 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-2 pl-2 justify-center lg:justify-start">
                    <button onClick={() => setBilling('monthly')} className={billing === 'monthly' ? 'text-white' : 'text-gray-600'}>Monthly</button>
                    <div 
                        onClick={() => setBilling(billing === 'monthly' ? 'quarterly' : 'monthly')}
                        className="w-10 h-5 md:w-12 md:h-6 border border-white/20 rounded-full relative cursor-pointer"
                    >
                        <motion.div 
                            layout 
                            className="w-3 h-3 md:w-4 md:h-4 bg-[#C6A688] rounded-full absolute top-1 left-1"
                            animate={{ x: billing === 'monthly' ? 0 : (window.innerWidth < 768 ? 18 : 22) }}
                        />
                    </div>
                    <span className={billing === 'quarterly' ? 'text-white' : 'text-gray-600'}>Quarterly (-15%)</span>
                </div>

                {/* Card 1: Essential */}
                <div 
                    onClick={() => setActivePlan('essential')}
                    className={`flex-1 p-6 md:p-8 border transition-all duration-300 cursor-pointer relative group flex flex-col justify-between rounded-sm min-h-[220px] ${
                        activePlan === 'essential' 
                        ? 'bg-[#111] border-white/20 scale-[1.02] lg:scale-100 shadow-2xl z-10' 
                        : 'bg-transparent border-white/5 opacity-60 hover:opacity-100'
                    }`}
                >
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-serif text-2xl md:text-3xl mb-1">Essential</h3>
                            <p className="text-[10px] uppercase tracking-widest text-gray-500">Maintenance Mode</p>
                        </div>
                        <Briefcase size={20} className={activePlan === 'essential' ? "text-white" : "text-gray-600"} />
                    </div>
                    <div className="mt-6 md:mt-8">
                        <div className="text-3xl md:text-4xl font-serif mb-2">${billing === 'monthly' ? '2,500' : '2,125'}</div>
                        <p className="text-[9px] text-gray-500 font-mono">PER MONTH</p>
                    </div>
                </div>

                {/* Card 2: Campaign */}
                <div 
                    onClick={() => setActivePlan('campaign')}
                    className={`flex-1 p-6 md:p-8 border transition-all duration-300 cursor-pointer relative group flex flex-col justify-between rounded-sm min-h-[220px] ${
                        activePlan === 'campaign' 
                        ? 'bg-[#1a1a1a] border-[#C6A688] scale-[1.02] lg:scale-100 shadow-2xl z-10' 
                        : 'bg-transparent border-white/5 opacity-60 hover:opacity-100'
                    }`}
                >
                    {activePlan === 'campaign' && (
                        <div className="absolute top-0 right-0 bg-[#C6A688] text-black text-[9px] font-bold uppercase px-3 py-1 tracking-widest">
                            Recommended
                        </div>
                    )}
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className={`font-serif text-2xl md:text-3xl mb-1 ${activePlan === 'campaign' ? 'text-[#C6A688]' : 'text-white'}`}>Campaign</h3>
                            <p className="text-[10px] uppercase tracking-widest text-gray-500">Growth Mode</p>
                        </div>
                        <Crown size={20} className={activePlan === 'campaign' ? "text-[#C6A688]" : "text-gray-600"} />
                    </div>
                    <div className="mt-6 md:mt-8">
                        <div className={`text-3xl md:text-4xl font-serif mb-2 ${activePlan === 'campaign' ? 'text-[#C6A688]' : 'text-white'}`}>
                            ${billing === 'monthly' ? '5,000' : '4,250'}
                        </div>
                        <p className="text-[9px] text-gray-500 font-mono">PER MONTH</p>
                    </div>
                </div>

            </div>

            {/* RIGHT COLUMN */}
            <div className="lg:col-span-7 flex flex-col gap-4">
                
                {/* 1. Asset Simulator */}
                <div className="flex-1">
                    <AssetSimulator plan={activePlan} />
                </div>

                {/* 2. Feature Breakdown */}
                <div className="bg-[#111] border border-white/5 p-6 md:p-8 lg:p-10 flex flex-col justify-center rounded-sm">
                    <AnimatePresence mode='wait'>
                        <motion.div 
                            key={activePlan}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-4 lg:gap-x-12"
                        >
                            <div className="space-y-1">
                                <div className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-2"><LayoutGrid size={12}/> Yield</div>
                                <div className="text-lg md:text-xl text-white font-serif">{activePlan === 'essential' ? '15 Photos' : '40 Photos'}</div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-2"><Film size={12}/> Video</div>
                                <div className="text-lg md:text-xl text-white font-serif">{activePlan === 'essential' ? '3 Reels' : '8 Reels + BTS'}</div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-2"><Zap size={12}/> Speed</div>
                                <div className="text-lg md:text-xl text-white font-serif">{activePlan === 'essential' ? '7 Days' : '48 Hours'}</div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-2"><Lock size={12}/> Access</div>
                                <div className="text-lg md:text-xl text-white font-serif">{activePlan === 'essential' ? 'Standard' : 'Priority'}</div>
                            </div>
                            {activePlan === 'campaign' && (
                                <div className="space-y-1 col-span-2">
                                    <div className="text-[10px] text-[#C6A688] uppercase tracking-widest flex items-center gap-2"><Star size={12}/> Exclusive Bonus</div>
                                    <div className="text-lg md:text-xl text-white font-serif">Creative Direction + Model Casting</div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

            </div>
        </div>
      </div>

      {/* 3. FOOTER CTA */}
      <div className="mt-16 md:mt-24 text-center px-6">
        <button className="w-full md:w-auto px-12 py-5 bg-[#C6A688] text-black font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs hover:bg-white transition-all duration-300 shadow-[0_0_30px_rgba(198,166,136,0.2)]">
            Initiate Partnership
        </button>
        <p className="mt-6 text-[9px] text-gray-600 font-mono uppercase tracking-widest">Limited to 5 Brands per Quarter</p>
      </div>

    </div>
  );
};

export default Retainer;