import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Import Pages
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import SessionBuilder from './pages/SessionBuilder';
import Retainer from './pages/Retainer';
import Events from './pages/Events';

// DESKTOP NAV LINK 
const NavLink = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link to={to} className="relative group py-2">
      <span className={`text-[10px] lg:text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${isActive ? 'text-[#C6A688]' : 'text-gray-400 group-hover:text-white'}`}>
        {children}
      </span>
      {isActive && (
        <motion.div 
          layoutId="nav-dot"
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#C6A688] rounded-full"
        />
      )}
    </Link>
  );
};

//  MOBILE NAV ITEM 
const MobileNavLink = ({ to, label, number, onClick, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: delay, duration: 0.4 }}
    >
      <Link 
        to={to} 
        onClick={onClick}
        className="group flex items-baseline gap-6 py-5 border-b border-white/5 active:bg-white/5 transition-colors"
      >
        <span className="text-xs font-mono text-[#C6A688]">{number}</span>
        <span className="text-3xl font-serif text-white group-hover:translate-x-2 transition-transform duration-300">
          {label}
        </span>
        <ArrowRight className="ml-auto text-[#C6A688] opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
      </Link>
    </motion.div>
  );
};

//NAVBAR  
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Lock scroll when menu is open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isOpen]);

  return (
    <>
      {/* FIXED NAVBAR HEADER */}
      <nav className="fixed w-full z-[999] top-0 left-0 bg-[#050505]/90 backdrop-blur-xl border-b border-white/5 h-20">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 h-full">
          <div className="flex items-center justify-between h-full">
            
            {/* Logo */}
            <Link to="/" className="text-xl font-serif font-bold tracking-widest text-white z-[1000] flex items-center gap-1 relative" onClick={() => setIsOpen(false)}>
              LENS<span className="text-[#C6A688]">.</span>
            </Link>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-10">
              <NavLink to="/">Studio</NavLink>
              <NavLink to="/portfolio">Portfolio</NavLink>
              <NavLink to="/session">Session</NavLink>
              <NavLink to="/retainer">Retainer</NavLink>
              <Link to="/events" className="ml-4 px-6 py-3 border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300">
                Event Planning
              </Link>
            </div>
            
            {/* Mobile Toggle Button */}
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="md:hidden text-white z-[1000] p-2 -mr-2 hover:text-[#C6A688] transition-colors focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>
      
      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            
            className="md:hidden fixed inset-0 z-[990] bg-[#050505] flex flex-col pt-20 h-[100dvh]"
          >
             {/* SCROLLABLE LINKS AREA */}
             <div className="flex-1 overflow-y-auto px-6 py-4">
               <div className="flex flex-col space-y-2">
                 <MobileNavLink to="/" label="Studio Home" number="/01" onClick={() => setIsOpen(false)} delay={0.1} />
                 <MobileNavLink to="/portfolio" label="The Archive" number="/02" onClick={() => setIsOpen(false)} delay={0.15} />
                 <MobileNavLink to="/session" label="Build Session" number="/03" onClick={() => setIsOpen(false)} delay={0.2} />
                 <MobileNavLink to="/retainer" label="Brand Retainer" number="/04" onClick={() => setIsOpen(false)} delay={0.25} />
                 <MobileNavLink to="/events" label="Event Coverage" number="/05" onClick={() => setIsOpen(false)} delay={0.3} />
               </div>
             </div>
             
             {/* FIXED BOTTOM FOOTER (Always visible due to shrink-0) */}
             <motion.div 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.4 }}
               className="shrink-0 p-6 border-t border-white/10 bg-[#080808] pb-safe" // pb-safe handles iPhone notch area
             >
                <div className="flex justify-between items-center mb-4 text-gray-500 text-[10px] font-mono uppercase tracking-widest">
                  <span>Los Angeles, CA</span>
                  <span>Est. 2024</span>
                </div>
                <Link 
                  to="/events" 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center w-full py-4 bg-[#C6A688] text-black font-bold uppercase tracking-[0.2em] text-xs hover:bg-white transition-colors shadow-lg shadow-[#C6A688]/10"
                >
                  Book Now
                </Link>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};


function App() {
  return (
    <Router>
      <Navbar />
      {/* Dark background for the whole app */}
      <div className="pt-20 min-h-screen bg-[#050505]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/session" element={<SessionBuilder />} />
          <Route path="/retainer" element={<Retainer />} />
          <Route path="/events" element={<Events />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;