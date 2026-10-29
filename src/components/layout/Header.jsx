import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../../data/siteConfig';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About us", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact us", path: "/contact" }
  ];

  const isWhiteHeader = true;

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-[9999] transition-all duration-300">



        {/* Main Navigation Panel */}
        <div
          className={`transition-all duration-300 ${isWhiteHeader
              ? 'bg-white text-slate-800 shadow-sm border-b border-slate-200/85'
              : 'bg-black/25 backdrop-blur-xs text-white border-b border-transparent'
            }`}
        >
          <div className="max-w-[1400px] mx-auto pl-2 pr-2 md:pl-4 md:pr-4 h-20 flex items-center justify-between gap-4 relative z-50">

            {/* Left: Logo Element (Fixed Width, Larger) */}
            <div className="shrink-0 flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <img 
                  src="/logo.png" 
                  alt="Arun Engineers & Services Logo" 
                  className="h-12 sm:h-16 w-auto object-contain brightness-100 invert-0"
                />
              </Link>
            </div>

            {/* Center: Navigation Links (Flex-1 Centered) */}
            <div className="hidden lg:flex flex-1 justify-center items-center gap-8 xl:gap-10">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`text-base font-bold tracking-wide transition-all relative py-1 border-b-2 whitespace-nowrap ${isWhiteHeader
                        ? isActive
                          ? 'text-[#E31E24] border-[#E31E24]'
                          : 'text-slate-700 border-transparent hover:text-[#E31E24] hover:border-slate-300'
                        : isActive
                          ? 'text-white border-white'
                          : 'text-white/85 border-transparent hover:text-white hover:border-white/40'
                      }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0 justify-end">
              {/* Consultation Phone Link */}
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className={`flex items-center gap-1.5 text-base font-black transition-colors whitespace-nowrap ${isWhiteHeader ? 'text-slate-800 hover:text-[#E31E24]' : 'text-white hover:text-[#E31E24]'
                  }`}
              >
                <Phone className="w-4 h-4 text-[#E31E24]" />
                <span>{siteConfig.contact.phone}</span>
              </a>

              {/* Book Appointment CTA Button -> Replaced with Request Quote */}
              <Link
                to="/contact"
                className="bg-[#E31E24] hover:bg-[#B81D24] text-white text-base font-extrabold px-5 py-3 rounded-xl flex items-center gap-2 shadow-xs transition-all duration-300 whitespace-nowrap border-0 cursor-pointer"
              >
                <span>Request Quote</span>
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-colors border-0 cursor-pointer ${isWhiteHeader ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
                }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>

        {/* Mobile Left-to-Right Slide-in Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="lg:hidden w-full bg-[#0b1c33] border-t border-white/10 shadow-xl"
            >
              <div className="py-4 px-6 flex flex-col gap-4 font-semibold text-white">
                {navItems.map((item) => (
                  <Link 
                    key={item.path} 
                    to={item.path} 
                    onClick={() => setIsOpen(false)}
                    className="py-2 border-b border-white/5 hover:text-[#E31E24] transition-colors text-base text-white normal-case"
                  >
                    {item.name.charAt(0).toUpperCase() + item.name.slice(1).toLowerCase()}
                  </Link>
                ))}
                <div className="pt-4 flex flex-col gap-3">
                  <a
                    href={`tel:${siteConfig.contact.phone || siteConfig.contact.consultation}`}
                    className="w-full py-2.5 rounded-lg border border-white/20 hover:bg-white/5 text-center flex items-center justify-center gap-2 font-bold text-white text-base normal-case"
                  >
                    <Phone className="w-4 h-4 text-[#E31E24]" />
                    <span>Call support</span>
                  </a>
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="w-full py-2.5 rounded-lg bg-[#E31E24] hover:bg-[#B81D24] text-white text-center flex items-center justify-center gap-2 font-bold transition-all text-base normal-case"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book appointment</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;


