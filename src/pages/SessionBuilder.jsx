import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Clock, Film, Check, ArrowRight, Loader2, Sparkles, X, MapPin, Layers, Receipt } from 'lucide-react';

const SessionBuilder = () => {
  const [config, setConfig] = useState({ type: 'Portrait', duration: '2 Hours', extras: 'None' });
  const [isBooking, setIsBooking] = useState(false);
  
  // Pricing Model
  const prices = {
    'Portrait': 500, 'Editorial': 1200, 'Brand': 2000,
    '2 Hours': 0, '4 Hours': 300, 'Full Day': 800,
    'None': 0, 'Film (35mm)': 150, 'Studio Rental': 400
  };

  const total = prices[config.type] + prices[config.duration] + prices[config.extras];

  const handleBooking = () => {
    setIsBooking(true);
    setTimeout(() => {
        setIsBooking(false);
        alert("Session Request Sent. Check your email for the deposit invoice.");
    }, 2000);
  };

  // OPTION CARD 
  const OptionCard = ({ label, icon: Icon, options, current, field }) => (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-6 text-[#C6A688] border-b border-white/5 pb-2">
        <Icon size={16} />
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">{label}</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => setConfig({ ...config, [field]: opt })}
            className={`relative py-6 px-5 text-left transition-all duration-300 border group overflow-hidden ${
              current === opt 
              ? 'border-[#C6A688] bg-[#C6A688]/5 text-white shadow-[0_0_20px_rgba(198,166,136,0.1)]' 
              : 'border-white/5 text-gray-500 hover:border-white/20 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className={`absolute top-0 left-0 h-[2px] bg-[#C6A688] transition-all duration-500 ${current === opt ? 'w-full' : 'w-0'}`}></div>

            <div className="relative z-10 flex justify-between items-start">
              <span className="text-xs md:text-sm font-mono uppercase tracking-wider">{opt}</span>
              <div className={`transition-all duration-300 ${current === opt ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
                 <Check size={14} className="text-[#C6A688]"/>
              </div>
            </div>
            
            {prices[opt] > 0 && field !== 'type' && (
               <div className="relative z-10 mt-2 text-[10px] font-mono text-[#C6A688] opacity-80">
                 +${prices[opt]}
               </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );

  // SUMMARY LIST ITEM 
  const SummaryRow = ({ label, val, price }) => (
    <motion.div 
        layout
        className="flex justify-between items-end border-b border-white/5 pb-4 group"
    >
        <div>
            <span className="block text-[9px] text-gray-600 uppercase tracking-widest mb-1">{label}</span>
            <span className="text-base md:text-lg font-serif text-white group-hover:text-[#C6A688] transition-colors">{val}</span>
        </div>
        <span className="font-mono text-xs text-[#C6A688]">{price > 0 ? `+$${price}` : '—'}</span>
    </motion.div>
  );

  return (
    <div className="h-[100dvh] bg-[#050505] text-white pt-20 flex flex-col lg:flex-row overflow-hidden">
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/*  LEFT PANEL: CONTROLS (Scrollable) */}
      <div className="flex-1 overflow-y-auto no-scrollbar relative w-full">
        <div className="p-6 md:p-12 lg:p-20 max-w-5xl mx-auto pb-40 lg:pb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8 }}
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-8 opacity-50">
                  <Layers size={14}/>
                  <span className="text-xs font-mono uppercase tracking-widest">Session Configurator v2.0</span>
              </div>
              
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl mb-6 text-white leading-tight">
                  Design Your <br/><span className="text-[#C6A688] italic">Shoot.</span>
              </h1>
              <p className="text-gray-500 text-sm md:text-lg mb-12 md:mb-16 max-w-xl font-light leading-relaxed">
                  Precision planning for precision results. Select your parameters below.
              </p>

              {/* Options */}
              <OptionCard label="01. Session Type" icon={Camera} options={['Portrait', 'Editorial', 'Brand']} current={config.type} field="type" />
              <OptionCard label="02. Timeframe" icon={Clock} options={['2 Hours', '4 Hours', 'Full Day']} current={config.duration} field="duration" />
              <OptionCard label="03. Production Extras" icon={Film} options={['None', 'Film (35mm)', 'Studio Rental']} current={config.extras} field="extras" />
              
              {/* MOBILE ONLY: INLINE SUMMARY (Appears at bottom of scroll) */}
              <div className="lg:hidden mt-12 pt-12 border-t border-white/10 opacity-60">
                 <h3 className="text-white font-serif text-xl mb-6 flex items-center gap-2"><Receipt size={16}/> Breakdown</h3>
                 <div className="space-y-4">
                    <SummaryRow label="Base Rate" val={config.type} price={prices[config.type]} />
                    <SummaryRow label="Duration" val={config.duration} price={prices[config.duration]} />
                    <SummaryRow label="Add-Ons" val={config.extras} price={prices[config.extras]} />
                 </div>
                 <div className="mt-8 p-4 bg-white/5 border border-white/5 rounded-sm">
                    <div className="flex items-center gap-2 text-gray-500 text-[10px] uppercase tracking-widest mb-1">
                        <MapPin size={10}/> Location
                    </div>
                    <div className="text-gray-400 font-mono text-xs">
                        Studio A, Los Angeles
                    </div>
                 </div>
              </div>

            </motion.div>
        </div>
      </div>

      {/* DESKTOP SIDEBAR / MOBILE FOOTER */}
      <div className="lg:w-[420px] xl:w-[480px] bg-[#080808] border-t lg:border-t-0 lg:border-l border-white/5 flex flex-col relative z-20 shadow-2xl lg:h-auto">
        
        {/* DESKTOP HEADER  */}
        <div className="hidden lg:block p-10 border-b border-white/5 bg-[#080808]/90 backdrop-blur-sm z-10">
            <div className="flex justify-between items-start mb-4 opacity-40">
                <div className="font-mono text-[9px] uppercase tracking-widest leading-relaxed">LENS STUDIO <br/>REF: 2024-882</div>
                <Sparkles size={14} />
            </div>
            <h3 className="text-xl font-serif text-white">Estimate Summary</h3>
        </div>

        {/* DESKTOP LIST  */}
        <div className="hidden lg:block flex-1 overflow-y-auto no-scrollbar p-10">
            <div className="space-y-2">
                <SummaryRow label="Base Rate" val={config.type} price={prices[config.type]} />
                <SummaryRow label="Duration" val={config.duration} price={prices[config.duration]} />
                <SummaryRow label="Add-Ons" val={config.extras} price={prices[config.extras]} />
            </div>
            <div className="mt-12 p-6 border border-white/5 rounded-sm bg-white/[0.02]">
                <div className="flex items-center gap-3 text-gray-500 text-[10px] uppercase tracking-widest mb-2">
                    <MapPin size={12}/> Location
                </div>
                <div className="text-gray-300 font-mono text-xs">
                    Studio A, 1200 Sunset Blvd<br/>Los Angeles, CA
                </div>
            </div>
        </div>

        {/* FOOTER ACTION */}
        <div className="fixed bottom-0 left-0 w-full lg:static lg:w-auto p-6 md:p-8 lg:p-10 border-t border-white/10 bg-[#080808] z-50 safe-area-pb">
          <div className="flex justify-between items-end mb-4 md:mb-6">
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">Total Due</span>
            <motion.span 
              key={total}
              initial={{ scale: 1.1, color: '#fff' }}
              animate={{ scale: 1, color: '#C6A688' }}
              className="text-4xl md:text-5xl font-serif leading-none"
            >
              ${total}
            </motion.span>
          </div>
          
          <button 
            onClick={handleBooking}
            disabled={isBooking}
            className="w-full py-4 md:py-5 bg-[#C6A688] text-black font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs hover:bg-white transition-all duration-300 flex items-center justify-center gap-4 disabled:opacity-70 disabled:cursor-not-allowed shadow-[0_0_25px_rgba(198,166,136,0.2)] active:scale-95"
          >
            {isBooking ? (
                <>Initializing <Loader2 className="animate-spin" size={14}/></>
            ) : (
                <>Book Session <ArrowRight size={14}/></>
            )}
          </button>
        </div>

      </div>

    </div>
  );
};

export default SessionBuilder;