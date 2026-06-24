import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Instagram, Clock } from 'lucide-react';
import Logo from './Logo';

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();
  const [isOpenNow, setIsOpenNow] = useState(true);

  // Since Cafe Creamoholic is open 24/7, we set live status to always open!
  useEffect(() => {
    setIsOpenNow(true);
  }, []);

  const handleLinkClick = (id, e) => {
    e.preventDefault();
    onNavigate(id);
  };

  const navColumn = [
    { name: 'Home Landing', id: 'home' },
    { name: 'Our Story', id: 'about' },
    { name: 'Signature Menu', id: 'menu' },
    { name: 'Why Choose Us', id: 'why-us' },
    { name: 'Photo Gallery', id: 'gallery' },
    { name: 'Guest Reviews', id: 'testimonials' },
    { name: 'Location & Hours', id: 'contact' },
  ];

  const menuQuickLinks = [
    { name: 'Irish Cold Coffee', id: 'menu' },
    { name: 'Cheese Garlic Bread', id: 'menu' },
    { name: 'Butter Masala Pizza', id: 'menu' },
    { name: 'Sizzling Muddy Brownie', id: 'menu' },
  ];

  return (
    <footer className="bg-primary-dark text-cream pt-24 pb-8 border-t border-sand/10 relative overflow-hidden">
      
      {/* Background radial accent patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#C67B3D_1.2px,transparent_1.2px)] [background-size:32px_32px] opacity-[0.03]" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-color/40 via-latte/20 to-accent-color/40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        


        {/* Four Main Grid Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-sand/10">
          
          {/* Col 1: About Café & Identity */}
          <div className="lg:col-span-4 flex flex-col items-center md:items-start space-y-6 text-center md:text-left">
            <Logo size="lg" light={true} className="!w-auto !h-auto items-center" />
            <p className="text-sand/70 text-xs leading-relaxed max-w-sm">
              Cafe Creamoholic is Gandhinagar's favorite 24/7 chocolate-themed sanctuary in Kudasan, bringing North Indian comfort food, gourmet Italian, rich thick shakes, and cozy laughter under one roof.
            </p>
            {/* Live Status indicator */}
            <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-primary/30 rounded-2xl border border-sand/10">
              <span className={`h-2.5 w-2.5 rounded-full ${isOpenNow ? 'bg-emerald-500 animate-pulse' : 'bg-red-400'}`} />
              <span className="text-xs font-semibold text-milk">
                {isOpenNow ? 'Open Now (24/7 Operations)' : 'Closed Now'}
              </span>
            </div>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/_creamoholiccafe_gandhinagar/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary hover:bg-accent-color text-milk p-2.5 rounded-full transition-all duration-200 cursor-pointer"
                aria-label="Instagram Profile"
              >
                <Instagram size={16} />
              </a>
              <span className="text-xs text-sand/80 font-mono">@_creamoholiccafe_gandhinagar</span>
            </div>
          </div>

          {/* Col 2: Navigation Jumps */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold tracking-widest text-[#FFFDF9] uppercase mb-6 pb-2 border-b border-sand/10 font-sans">
              Explore Our Space
            </h4>
            <ul className="space-y-3.5 text-xs">
              {navColumn.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(link.id, e)}
                    className="text-sand/80 hover:text-accent-color font-medium transition-colors block py-0.5"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular Menu items */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold tracking-widest text-[#FFFDF9] uppercase mb-6 pb-2 border-b border-sand/10 font-sans">
              Popular Menu
            </h4>
            <ul className="space-y-3.5 text-xs">
              {menuQuickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href="#menu"
                    onClick={(e) => handleLinkClick('menu', e)}
                    className="text-sand/80 hover:text-accent-color font-medium transition-colors block py-0.5"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Reach Us Address/Contact */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-xs font-bold tracking-widest text-[#FFFDF9] uppercase mb-6 pb-2 border-b border-sand/10 font-sans">
              Get in Touch
            </h4>
            <div className="space-y-4 text-xs text-sand/80">
              <div className="flex items-start gap-3 leading-relaxed">
                <MapPin size={16} className="text-accent-color shrink-0 mt-0.5" />
                <span>
                  Shop No 58 & 59, G Block, Krushnakunj Building, Kudasan, Gandhinagar, Gujarat 382419
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-accent-color shrink-0" />
                <span>
                  Everyday: Open 24 Hours (24/7)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-accent-color shrink-0" />
                <a
                  href="tel:08980665597"
                  className="font-mono text-milk font-semibold hover:text-accent-color transition-colors"
                >
                  08980665597
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: copyright, love, credit */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center text-[11px] text-sand/55">
          <p>© {currentYear} Cafe Creamoholic. All Rights Reserved.</p>

          <div className="flex items-center gap-4">
            <a href="#about" onClick={(e) => handleLinkClick('about', e)} className="hover:text-accent-color transition-colors">Our Story</a>
            <span className="h-3.5 w-px bg-sand/15" />
            <a href="#contact" onClick={(e) => handleLinkClick('contact', e)} className="hover:text-accent-color transition-colors">Find Directions</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
