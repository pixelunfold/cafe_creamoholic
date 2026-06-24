import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUp, Coffee, Instagram } from 'lucide-react';
import Logo from './Logo';

export default function Header({ activeSection, onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll for backgrounds and top-back button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Menu', id: 'menu' },
    { name: 'Why Us', id: 'why-us' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Visit Us', id: 'contact' },
  ];

  const handleLinkClick = (id) => {
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        id="navbar"
        className={`fixed left-0 right-0 z-50 transition-all duration-500 px-4 md:px-6 lg:px-8 ${
          isScrolled ? 'top-3 md:top-4' : 'top-5 md:top-6'
        }`}
      >
        <div 
          className="max-w-7xl mx-auto w-full transition-all duration-500 rounded-2xl border border-milk/15 shadow-2xl bg-primary-dark/65 backdrop-blur-md py-2.5 px-6"
        >
          <div className="flex items-center justify-between h-12">
            
            {/* Logo area */}
            <div 
              className="flex items-center cursor-pointer select-none"
              onClick={() => handleLinkClick('home')}
            >
              <Logo size="sm" showSubtitle={false} light={true} row={true} />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`relative text-[13px] font-medium tracking-wide transition-colors py-2 cursor-pointer whitespace-nowrap ${
                      isActive ? 'text-accent-color font-semibold' : 'text-milk/80 hover:text-milk'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-color rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>
            
            {/* Right Side Actions with Outline Button & Divider & Social Icon */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => handleLinkClick('contact')}
                className="border border-milk/30 text-milk hover:bg-milk hover:text-primary-dark px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg flex items-center justify-center cursor-pointer"
              >
                Book a Table
              </button>
              
              <div className="h-4 w-[1px] bg-milk/20" />
              
              <a
                href="https://www.instagram.com/_creamoholiccafe_gandhinagar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-milk/70 hover:text-milk hover:scale-110 transition-all duration-200"
                aria-label="Instagram Link"
              >
                <Instagram size={18} />
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="flex lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-milk/90 hover:text-milk p-2 rounded-lg transition-colors"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-2 bg-primary-dark/95 backdrop-blur-md rounded-2xl border border-milk/10 overflow-hidden shadow-2xl"
            >
              <div className="px-4 py-4 space-y-1 flex flex-col">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleLinkClick(link.id)}
                      className={`block px-4 py-3 rounded-xl text-sm font-medium text-left transition-all ${
                        isActive
                          ? 'bg-accent-color/10 text-accent-color border-l-4 border-accent-color pl-6'
                          : 'text-milk/80 hover:bg-milk/5 hover:text-milk'
                      }`}
                    >
                      {link.name}
                    </button>
                  );
                })}
                <div className="pt-4 pb-2 flex flex-col gap-3 border-t border-milk/10 mt-2">
                  <button
                    onClick={() => handleLinkClick('contact')}
                    className="w-full bg-accent-color hover:bg-accent-hover text-milk py-3 rounded-xl font-bold uppercase tracking-wider text-xs text-center shadow-md transition-all duration-300"
                  >
                    Book a Table
                  </button>
                  <a
                    href="https://www.instagram.com/_creamoholiccafe_gandhinagar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-milk/70 hover:text-milk py-2 text-xs transition-colors"
                  >
                    <Instagram size={16} />
                    <span>Follow @_creamoholiccafe_gandhinagar</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Floating Back-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={handleScrollToTop}
            className="fixed bottom-6 right-6 z-40 bg-accent-color hover:bg-accent-hover text-milk p-3.5 rounded-full shadow-lg transition duration-300 hover:-translate-y-1 group cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={20} className="transition-transform duration-300 group-hover:scale-110" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
