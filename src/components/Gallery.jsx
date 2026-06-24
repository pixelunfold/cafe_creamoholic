import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { galleryItems } from '../data';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const tabs = [
    { name: 'All Photos', id: 'all' },
    { name: 'Warm Ambience', id: 'ambience' },
    { name: 'Coffee Brewing', id: 'brewing' },
    { name: 'Artisanal Food', id: 'food' },
    { name: 'Cafe Moments', id: 'moments' },
  ];

  const filteredGallery = activeTab === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeTab);

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === null || prev === 0 ? filteredGallery.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === null || prev === filteredGallery.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-24 bg-cream/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent-color font-semibold tracking-widest text-xs uppercase block mb-3">
            Visual Storytelling
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-heading tracking-tight mb-4">
            Capturing Memories at Cafe Creamoholic
          </h2>
          <div className="h-1 w-16 bg-accent-color mx-auto mb-6 rounded-full" />
          <p className="text-body text-base md:text-lg">
            Take a visual tour of our beautifully designed chocolate-inspired cafe interior, fresh thick shakes, hot Italian cooking, dual-concept seating, and late-night celebrations.
          </p>
        </div>

        {/* Gallery Tabs matching Menu Filter Style exactly */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12 border-b border-sand pb-6">
          <div className="flex flex-wrap items-center justify-center gap-2 p-2 bg-cream/60 backdrop-blur-xl rounded-3xl border border-white/50 shadow-[0_8px_32px_0_rgba(71,52,40,0.15)] max-w-fit mx-auto">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-milk z-10'
                      : 'text-body hover:text-accent-color'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-gallery-tab-pill" // Shared layout ID for the dynamic pill slide effect
                      className="absolute inset-0 bg-primary rounded-2xl -z-10 shadow-lg"
                      transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                    />
                  )}
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Photo Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                key={item.id}
                onClick={() => setLightboxIndex(index)}
                className="relative pb-[80%] rounded-2xl overflow-hidden group border border-sand bg-primary/10 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                {/* Lazy loading images inside custom card grids */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  loading="lazy"
                />

                {/* Glassmorphic hover details */}
                <div className="absolute inset-0 bg-primary-dark/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 select-none md:p-6">
                  <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-between">
                    <div className="space-y-0.5">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-latte">{item.category}</span>
                      <h4 className="text-sm font-serif font-bold text-milk">{item.title}</h4>
                    </div>
                    <div className="p-2 bg-milk/20 rounded-full text-milk backdrop-blur-md">
                      <Maximize2 size={14} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Overlay Zoom View */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxIndex(null)}
                className="absolute inset-0 bg-primary-dark/95 backdrop-blur-md"
              />

              {/* Lightbox content panel */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="max-w-4xl w-full relative z-10 flex flex-col items-center select-none"
              >
                {/* Closing cross */}
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="absolute -top-12 right-0 text-milk hover:text-latte transition-colors flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold cursor-pointer"
                >
                  Close [ Esc ]
                </button>

                {/* Photo slide box */}
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                  <img
                    src={filteredGallery[lightboxIndex].image}
                    alt={filteredGallery[lightboxIndex].title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />

                  {/* Nav Arrow controls */}
                  <button
                    onClick={handlePrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-milk p-2.5 rounded-full transition-colors cursor-pointer"
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-milk p-2.5 rounded-full transition-colors cursor-pointer"
                    aria-label="Next Slide"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>

                {/* Sub title info bar */}
                <div className="text-center mt-4 text-milk space-y-1">
                  <h4 className="text-lg font-serif font-bold">
                    {filteredGallery[lightboxIndex].title}
                  </h4>
                  <p className="text-[10px] sm:text-xs font-bold text-latte uppercase tracking-widest font-mono">
                    Category: {filteredGallery[lightboxIndex].category} • {lightboxIndex + 1} / {filteredGallery.length}
                  </p>
                </div>

              </motion.div>

            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
