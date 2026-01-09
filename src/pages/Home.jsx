import React, { useState } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowDown, Camera, Aperture, Globe, Play, Maximize2, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';


const ProgressBar = () => {
  const { scrollYProgress } = useScroll();
  return (
    <div className="fixed left-0 top-0 bottom-0 w-1.5 bg-white/5 z-50 hidden lg:block">
      <motion.div 
        style={{ scaleY: scrollYProgress }} 
        className="w-full bg-[#C6A688] origin-top h-full"
      />
    </div>
  );
};

const Section = ({ children, className = "" }) => (
  <section className={`relative w-full min-h-screen lg:h-screen lg:snap-center flex flex-col justify-center overflow-hidden border-b border-white/5 ${className}`}>
    {children}
  </section>
);

// 1. HERO: CINEMATIC OPENER 
const Hero = () => {
  return (
    <Section className="bg-[#050505] text-white">
      {/* Background Image with Slow Zoom */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          className="w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-40"
            alt="Cinematic Studio"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/70 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-9">
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="h-[1px] w-12 bg-[#C6A688]"></span>
            <span className="text-[#C6A688] tracking-[0.4em] uppercase text-xs font-bold">LENS • Studio</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-6xl md:text-8xl lg:text-[8rem] leading-[0.9] tracking-tighter mb-8 text-white mix-blend-overlay"
          >
            Silence <br/> 
            <span className="italic font-light text-gray-400">in Motion.</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-6"
          >
            <Link to="/portfolio" className="px-10 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-[#C6A688] hover:text-white transition-colors duration-300">
              View Portfolio
            </Link>
            <button className="px-10 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-colors duration-300 flex items-center gap-3">
              <Play size={12} fill="currentColor"/> Showreel
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Hint */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-widest text-gray-500">Scroll</span>
        <ArrowDown size={16} className="text-[#C6A688]" />
      </motion.div>
    </Section>
  );
};

//  2. PORTFOLIO: BENTO GRID 
const Portfolio = () => {
  return (
    <Section className="bg-[#0a0a0a]">
      <div className="max-w-[1600px] w-full mx-auto px-6 md:px-12 h-full flex flex-col justify-center">
        
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl md:text-6xl font-serif text-white">Selected Works</h2>
          <span className="text-[#C6A688] font-mono text-xs uppercase tracking-widest">Gallery 2024-25</span>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[60vh] md:h-[65vh]">
          
          {/* Main Feature (Large Left) */}
          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="md:col-span-2 md:row-span-2 relative group overflow-hidden bg-[#111]"
          >
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all z-10" />
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" alt="Fashion" />
            <div className="absolute bottom-6 left-6 z-20">
              <span className="bg-white text-black text-[10px] font-bold px-2 py-1 uppercase tracking-wider">Editorial</span>
              <h3 className="text-white font-serif text-3xl mt-2">Vogue Italia</h3>
            </div>
          </motion.div>

          {/* Secondary Feature (Top Right) */}
          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="md:col-span-2 relative group overflow-hidden bg-[#111]"
          >
            <img src="/beach.jpg" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" alt="Noir" />
            <div className="absolute top-6 right-6 z-20">
              <span className="bg-[#C6A688] text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">Noir Series</span>
            </div>
          </motion.div>

          {/* Tertiary Feature (Bottom Right 1) */}
          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="relative group overflow-hidden bg-[#111]"
          >
            <img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" alt="Portrait" />
          </motion.div>

          {/* Link Block (Bottom Right 2) */}
          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="relative group overflow-hidden bg-[#111] flex items-center justify-center border border-white/10 hover:border-[#C6A688] transition-colors cursor-pointer"
          >
             <Link to="/portfolio" className="text-center group">
               <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mx-auto mb-4 text-white group-hover:bg-[#C6A688] group-hover:border-[#C6A688] group-hover:text-black transition-all duration-300">
                 <ArrowRight size={24} />
               </div>
               <span className="text-white text-xs uppercase tracking-widest group-hover:text-[#C6A688] transition-colors">View Archive</span>
             </Link>
          </motion.div>

        </div>
      </div>
    </Section>
  );
};

//  3. SERVICES: CURTAIN REVEAL 
const Services = () => {
  const [active, setActive] = useState(0);
  const services = [
    { id: "01", title: "Fashion Editorial", desc: "Campaigns, Lookbooks, & Brand Identity.", img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800" },
    { id: "02", title: "Cinematic Wedding", desc: "Documentary storytelling for your day.", img: "https://assets.minted.com/image/upload/v1735792462/Minted_Onsite_Assets/2025/SEO%20Content%20Articles/wedding-processional-01.jpg" },
    { id: "03", title: "Studio Portraiture", desc: "Raw character studies & Headshots.", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800" },
  ];

  return (
    <Section className="bg-[#050505]">
      <div className="max-w-[1600px] w-full mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center h-full">
        
        {/* Left: Text List */}
        <div>
          <span className="text-[#C6A688] uppercase tracking-[0.4em] text-xs font-bold block mb-12">/// Expertise</span>
          <div className="space-y-8">
            {services.map((s, i) => (
              <div 
                key={i}
                onMouseEnter={() => setActive(i)}
                className={`cursor-pointer transition-all duration-500 border-l-2 pl-8 py-2 ${active === i ? 'border-[#C6A688] opacity-100 translate-x-4' : 'border-white/10 opacity-40'}`}
              >
                <span className="font-mono text-sm mb-2 block text-[#C6A688]">/{s.id}</span>
                <h3 className="text-4xl md:text-6xl font-serif text-white mb-2">{s.title}</h3>
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: active === i ? 'auto' : 0, opacity: active === i ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <p className="text-gray-400 text-lg mt-4 max-w-md font-light">{s.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Image Curtain */}
        <div className="relative h-[50vh] lg:h-[70vh] w-full overflow-hidden rounded-sm hidden lg:block border border-white/10">
          <AnimatePresence mode='wait'>
            <motion.img 
              key={active}
              initial={{ scale: 1.1, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 1.1, opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              src={services[active].img}
              className="absolute inset-0 w-full h-full object-cover"
              alt="Service Preview"
            />
            {/* Grain Overlay */}
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          </AnimatePresence>
        </div>

      </div>
    </Section>
  );
};

//  4. TELEMETRY: TECH SPECS (The "Pro" Details) 
const Telemetry = () => {
  return (
    <Section className="bg-[#0a0a0a]">
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 flex flex-col justify-center h-full">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
             <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">Technical <br/>Specifications.</h2>
             <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg font-light">
               We utilize industry-leading gear to ensure color accuracy, dynamic range, and print-ready resolution. 
               <span className="text-[#C6A688]"> Every pixel matters.</span>
             </p>
             <Link to="/contact" className="inline-flex items-center gap-3 text-[#C6A688] uppercase tracking-widest text-xs font-bold hover:text-white transition-colors">
               <Layers size={16} /> Check Availability
             </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
             {[
               { icon: Camera, label: "Main System", val: "Sony Alpha 1" },
               { icon: Aperture, label: "Glass", val: "G-Master Prime" },
               { icon: Maximize2, label: "Cyclorama", val: "2000 Sq Ft" },
               { icon: Globe, label: "Location", val: "Los Angeles" },
             ].map((item, i) => (
               <motion.div 
                 key={i}
                 whileHover={{ y: -5, backgroundColor: '#111' }}
                 className="bg-[#0a0a0a] p-8 border border-white/10 hover:border-[#C6A688] transition-all duration-300 group"
               >
                 <item.icon className="text-[#C6A688] mb-4 group-hover:scale-110 transition-transform" size={24} />
                 <div className="text-gray-500 text-xs uppercase tracking-widest mb-2">{item.label}</div>
                 <div className="text-white font-serif text-xl">{item.val}</div>
               </motion.div>
             ))}
          </div>
        </div>

      </div>
    </Section>
  );
};

// 5. FOOTER: BIG TYPOGRAPHY 
const Footer = () => {
  return (
    <Section className="bg-[#050505] text-white">
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 flex flex-col justify-center h-full relative z-10">
        
        <div className="text-center mb-12">
          {/* Massive Text Effect */}
          <h2 className="text-[15vw] font-serif leading-[0.8] text-white/5 select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none">
            LENS STUDIO
          </h2>
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-5xl font-serif mb-8">Ready to create?</h3>
            <Link to="/session" className="inline-block px-12 py-5 bg-[#C6A688] text-black font-bold uppercase tracking-widest text-sm hover:bg-white transition-all duration-300 shadow-[0_0_30px_rgba(198,166,136,0.3)]">
              Book Session
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-mono uppercase tracking-widest mt-auto pb-8">
          <p>© 2024 LENS Studio.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
            <a href="#" className="hover:text-white transition">Email</a>
          </div>
        </div>

      </div>
    </Section>
  );
};

// MAIN PAGE ASSEMBLY
const Home = () => {
  return (
    // 'snap-y snap-mandatory' creates the sticky scroll effect on compatible devices (Laptops)
    <div className="home-scroll bg-[#050505] h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar">
      <ProgressBar />
      <div className="snap-start"><Hero /></div>
      <div className="snap-start"><Portfolio /></div>
      <div className="snap-start"><Services /></div>
      <div className="snap-start"><Telemetry /></div>
      <div className="snap-start"><Footer /></div>
    </div>
  );
};

export default Home;