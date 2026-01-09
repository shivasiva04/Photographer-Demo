import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { X, Aperture, Maximize2, ArrowRight, Camera, Film, Sliders, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom'; // <--- FIXED: Added missing import

// DATA
const works = [
  { id: 1, title: "Vogue September", cat: "Editorial", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200", specs: { cam: "Sony A1", lens: "50mm GM", iso: "100", f: "1.2" }, desc: "High contrast fashion editorial shot in Milan. Focusing on texture and silhouette." },
  { id: 2, title: "The Union", cat: "Wedding", img: "https://images-pw.pixieset.com/page/k46w0J/JOH_2824-5fd12173-1500.jpg", specs: { cam: "Canon R5", lens: "85mm", iso: "800", f: "1.8" }, desc: "Cinematic documentation of a rainy wedding in London. Capturing the raw emotion." },
  { id: 3, title: "Noir Series", cat: "Portrait", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1200", specs: { cam: "Leica M6", lens: "35mm", iso: "400", f: "2.8" }, desc: "B&W character study using single source Rembrandt lighting." },
  { id: 4, title: "Essence", cat: "Commercial", img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200", specs: { cam: "Phase One", lens: "100mm", iso: "50", f: "8.0" }, desc: "Product campaign for luxury perfume brand. 100MP detail resolution." },
  { id: 5, title: "Urban Decay", cat: "Editorial", img: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=1200", specs: { cam: "Sony A7S", lens: "24mm", iso: "3200", f: "2.0" }, desc: "Street fashion featuring architectural geometry and neon lighting." },
  { id: 6, title: "Golden Hour", cat: "Wedding", img: "https://www.alfaazphotography.com/wp-content/uploads/2020/05/FW-_-SA-1621-1536x1024.jpg", specs: { cam: "Canon R5", lens: "50mm", iso: "200", f: "1.4" }, desc: "Natural light elopement in the desert. Sun flare usage." },
];

// LIGHTBOX 
const Lightbox = ({ work, onClose }) => (
  <motion.div 
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 z-[9999] bg-[#050505]/98 flex flex-col lg:flex-row"
    onClick={onClose}
  >
    {/* Close Button */}
    <button onClick={onClose} className="absolute top-6 right-6 z-50 text-white/50 hover:text-white transition p-2 bg-black/20 rounded-full backdrop-blur-md">
      <X size={32}/>
    </button>

    {/* Image Container (Interactive Pan) */}
    <div className="flex-1 relative h-[50vh] lg:h-full bg-black flex items-center justify-center overflow-hidden cursor-zoom-out p-4 lg:p-12">
      <motion.img 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        transition={{ duration: 0.5, ease: "circOut" }}
        src={work.img} 
        className="w-full h-full object-contain shadow-2xl" 
        alt={work.title} 
      />
    </div>

    {/* Metadata Panel */}
    <motion.div 
      initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}
      className="lg:w-[450px] bg-[#0a0a0a] border-t lg:border-t-0 lg:border-l border-white/10 p-8 lg:p-12 flex flex-col justify-center relative shadow-[0_0_50px_rgba(0,0,0,0.5)]"
      onClick={e => e.stopPropagation()}
    >
      <div className="mb-8 lg:mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-[1px] w-8 bg-[#C6A688]"></span>
          <span className="text-[#C6A688] font-mono text-xs uppercase tracking-widest">Project 0{work.id}</span>
        </div>
        <h2 className="font-serif text-4xl lg:text-6xl text-white leading-[0.9] mb-6">{work.title}</h2>
        <p className="text-gray-400 text-sm leading-relaxed font-light">{work.desc}</p>
      </div>

      {/* Tech Specs HUD */}
      <div className="grid grid-cols-2 gap-y-6 gap-x-4 border-t border-white/10 pt-8 mb-8 lg:mb-12">
        <div>
          <div className="flex items-center gap-2 text-gray-500 mb-1 text-xs uppercase tracking-widest"><Camera size={14}/> Body</div>
          <div className="text-white font-mono">{work.specs.cam}</div>
        </div>
        <div>
          <div className="flex items-center gap-2 text-gray-500 mb-1 text-xs uppercase tracking-widest"><Aperture size={14}/> Lens</div>
          <div className="text-white font-mono">{work.specs.lens}</div>
        </div>
        <div>
          <div className="flex items-center gap-2 text-gray-500 mb-1 text-xs uppercase tracking-widest"><Film size={14}/> ISO</div>
          <div className="text-white font-mono">{work.specs.iso}</div>
        </div>
        <div>
          <div className="flex items-center gap-2 text-gray-500 mb-1 text-xs uppercase tracking-widest"><Sliders size={14}/> Aperture</div>
          <div className="text-white font-mono">f/{work.specs.f}</div>
        </div>
      </div>

      <button className="w-full py-4 lg:py-5 bg-white text-black font-bold uppercase tracking-[0.2em] text-xs hover:bg-[#C6A688] hover:text-white transition-colors duration-300">
        Inquire About Print
      </button>
    </motion.div>
  </motion.div>
);

// MAIN PAGE 
const Portfolio = () => {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const filtered = filter === "All" ? works : works.filter(w => w.cat === filter);

  // Parallax Scroll logic for Header
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, -50]);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      
      {/* 1. CINEMATIC HEADER (FILM STRIP STYLE) */}
      <section className="relative h-[50vh] lg:h-[60vh] flex items-end pb-12 lg:pb-24 px-6 md:px-12 overflow-hidden border-b border-white/5">
        <motion.div style={{ y }} className="absolute inset-0 opacity-30 pointer-events-none">
           <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2000" className="w-full h-full object-cover" alt="bg"/>
           <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent"></div>
        </motion.div>

        <div className="relative z-10 w-full max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-end gap-12">
          <div>
            <span className="text-[#C6A688] font-mono text-xs uppercase tracking-widest mb-4 block">/// The Collection</span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif leading-[0.85] tracking-tighter">
              Visual <br/><span className="text-white/20 italic">Archive.</span>
            </h1>
          </div>
          
          {/* CATEGORY FILTER */}
          <div className="flex gap-2 flex-wrap max-w-md">
            {["All", "Editorial", "Wedding", "Portrait", "Commercial"].map(cat => (
              <button 
                key={cat} 
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest border transition-all duration-300 ${
                  filter === cat 
                  ? "bg-[#C6A688] border-[#C6A688] text-black" 
                  : "border-white/10 text-gray-500 hover:border-white hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. MASONRY GRID (THE MODEL LOOK) */}
      <section className="px-4 md:px-12 py-20">
        <div className="max-w-[1600px] mx-auto">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <AnimatePresence>
              {filtered.map((work, i) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  key={work.id}
                  onClick={() => setSelected(work)}
                  className="group relative cursor-pointer"
                >
                  <div className="overflow-hidden bg-[#111] aspect-[3/4] relative border border-white/5">
                    <img 
                      src={work.img} 
                      alt={work.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 grayscale group-hover:grayscale-0" 
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                       <div className="w-20 h-20 rounded-full border border-white/30 flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-300">
                          <Maximize2 className="text-[#C6A688]" size={24} />
                       </div>
                    </div>
                  </div>

                  {/* Caption */}
                  <div className="mt-4 flex justify-between items-start opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                    <div>
                      <h3 className="text-lg font-serif text-white">{work.title}</h3>
                      <p className="text-[10px] text-[#C6A688] uppercase tracking-widest mt-1">{work.cat}</p>
                    </div>
                    <span className="font-mono text-xs text-gray-500">0{work.id}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="border-t border-white/5 py-24 text-center bg-[#0a0a0a]">
        <h2 className="text-4xl md:text-5xl font-serif mb-8 text-white">Seen enough?</h2>
        <Link to="/session" className="inline-flex items-center gap-4 text-lg border-b border-[#C6A688] pb-1 text-white hover:text-[#C6A688] transition-colors">
          Book This Style <ArrowRight />
        </Link>
      </section>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selected && <Lightbox work={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;