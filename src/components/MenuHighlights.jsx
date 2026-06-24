import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { menuItems } from '../data';
import { Flame, Info, Check } from 'lucide-react';

export default function MenuHighlights() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [
    { name: 'All Favorites', id: 'all' },
    { name: 'Specialty Coffees', id: 'coffee' },
    { name: 'Gourmet Pizzas', id: 'pizza' },
    { name: 'Loaded Nachos', id: 'nachos' },
    { name: 'Desserts & Sweets', id: 'desserts' },
    { name: 'Cold & Refreshing', id: 'refreshing' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <section id="menu" className="py-24 bg-vanilla/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent-color font-semibold tracking-widest text-xs uppercase block mb-3">
            Handcrafted with Passion
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-heading tracking-tight mb-4">
            Signature Menu Highlights
          </h2>
          <div className="h-1 w-16 bg-accent-color mx-auto mb-6 rounded-full" />
          <p className="text-body text-base md:text-lg">
            Discover Gandhinagar's favorite 24/7 dining choice. From rich thick shakes of Kudasan to hot local comfort food, our menu is loaded with freshly crafted local recipes.
          </p>
        </div>

        {/* Category Filters Row */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12 border-b border-sand pb-6">
          
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 p-2 bg-cream/60 backdrop-blur-xl rounded-3xl border border-white/50 shadow-[0_8px_32px_0_rgba(71,52,40,0.15)] max-w-fit mx-auto">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-milk z-10'
                      : 'text-body hover:text-accent-color'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-category-pill"
                      className="absolute inset-0 bg-primary rounded-2xl -z-10 shadow-lg"
                      transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                    />
                  )}
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  onClick={() => setSelectedProduct(item)}
                  className="bg-milk rounded-3xl overflow-hidden border border-sand/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
                >
                  
                  {/* Card Header Image Area */}
                  <div className="relative h-64 overflow-hidden bg-primary/10">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Dark gradient overlay for typography readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-90" />

                    {/* Floating Tag */}
                    {item.tag && (
                      <span className="absolute top-4 left-4 bg-accent-color/90 text-milk text-xs font-bold px-3 py-1 rounded-full tracking-wide backdrop-blur-sm flex items-center gap-1 shadow-sm">
                        <Flame size={12} className="animate-pulse" />
                        {item.tag}
                      </span>
                    )}

                    {/* Quick Info Hover Overlay */}
                    <div className="absolute inset-0 bg-primary/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                      <Info size={32} className="text-latte mb-2" />
                      <p className="text-milk/90 text-sm font-medium mb-3">
                        View item details & ingredients
                      </p>
                      <span className="bg-accent-color text-milk text-xs font-semibold px-4 py-2 rounded-full">
                        Quick Look
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="text-lg font-serif font-bold text-heading group-hover:text-accent-color transition-colors duration-200">
                        {item.name}
                      </h3>
                    </div>

                    <p className="text-body text-xs sm:text-sm line-clamp-2 mb-6 flex-grow">
                      {item.description}
                    </p>

                    {/* Card Price / CTA Footer */}
                    <div className="flex items-center justify-between border-t border-sand/50 pt-4 mt-auto">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-muted tracking-widest uppercase">Price</span>
                        <span className="text-lg font-bold text-accent-color">
                          {item.priceINR}
                        </span>
                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Detail Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Back drop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-primary-dark/85 backdrop-blur-sm"
              />

              {/* Modal Content */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="bg-milk max-w-lg w-full rounded-custom overflow-hidden shadow-2xl relative z-10 border border-sand"
              >
                <div className="relative h-60 bg-primary/25">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Floating Close Button */}
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="absolute top-4 right-4 bg-primary-dark/60 hover:bg-primary text-milk p-2.5 rounded-full transition-colors backdrop-blur-sm"
                    aria-label="Close"
                  >
                    <XIcon size={18} />
                  </button>
                </div>

                <div className="p-8">
                  <span className="text-xs text-accent-color font-bold uppercase tracking-widest block mb-1">
                    {selectedProduct.category} Favorite
                  </span>
                  <h3 className="text-2xl font-serif text-heading font-bold mb-3">
                    {selectedProduct.name}
                  </h3>
                  
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xl font-bold text-accent-color">
                      {selectedProduct.priceINR}
                    </span>
                  </div>

                  <p className="text-body text-sm leading-relaxed mb-6">
                    {selectedProduct.description}
                  </p>

                  <div className="bg-cream/60 p-4 rounded-xl border border-sand/50 mb-6 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                      <Check size={14} className="text-accent-color" />
                      <span>Freshly brewed on espresso order</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                      <Check size={14} className="text-accent-color" />
                      <span>Organic dairy and crust components used</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="w-full bg-primary hover:bg-primary-light text-milk font-semibold py-3.5 rounded-full tracking-wide shadow-md transition duration-300 text-center text-sm"
                  >
                    Close Details
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

function XIcon({ size = 20 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  );
}
