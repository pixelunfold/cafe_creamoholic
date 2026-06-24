import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { testimonials } from '../data';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplayActive, setIsAutoplayActive] = useState(true);
  const autoplayTimer = useRef(null);

  // Auto-play the sliding testimonials
  useEffect(() => {
    if (isAutoplayActive) {
      autoplayTimer.current = setInterval(() => {
        handleNext();
      }, 6000);
    }
    return () => {
      if (autoplayTimer.current) clearInterval(autoplayTimer.current);
    };
  }, [currentIndex, isAutoplayActive]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-primary-dark text-milk relative overflow-hidden">
      
      {/* Decorative large backdrop quote */}
      <div className="absolute -top-10 -left-10 text-milk/[0.03] select-none pointer-events-none">
        <Quote size={320} className="stroke-[0.3]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading & Rating Score summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left: Heading block */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-accent-color font-semibold tracking-widest text-xs uppercase block">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-milk tracking-tight">
              Loved by Thousands of Customers
            </h2>
            <div className="h-1 w-16 bg-accent-color rounded-full mb-6" />
            <p className="text-sand/85 text-base md:text-lg max-w-2xl">
              With more than 5,100 high-rating reviews from satisfied foodies and late-night dine-in lovers in Kudasan, Cafe Creamoholic has premium neighborhood memories written all over it.
            </p>
          </div>

          {/* Right: Average Score summary card */}
          <div className="lg:col-span-5 bg-milk/5 p-8 rounded-custom border border-milk/10 shadow-xl flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left backdrop-blur-md">
            <div>
              <div className="text-5xl font-extrabold font-serif text-milk tracking-tight md:text-6xl mb-2">
                4.2
              </div>
              <div className="flex items-center justify-center md:justify-start gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={18} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-xs text-sand/75 font-medium uppercase tracking-wider">
                Average Rating Score
              </p>
            </div>
            
            <div className="h-px w-full md:h-16 md:w-px bg-milk/15" /> 

            <div className="space-y-1">
              <span className="text-sm font-bold text-milk block">5,189+ Happy Customers</span>
              <p className="text-xs text-sand/75">
                Verified reviews via Google Business Profile, Justdial & Zomato.
              </p>
            </div>
          </div>

        </div>

        {/* Carousel Slider Panel */}
        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoplayActive(false)}
          onMouseLeave={() => setIsAutoplayActive(true)}
        >
          {/* Testimonial Active Body (Glassmorphic) */}
          <div className="bg-milk/10 backdrop-blur-lg rounded-custom border border-milk/15 shadow-2xl p-8 md:p-14 flex flex-col justify-between relative overflow-hidden min-h-[380px] sm:min-h-[320px] md:min-h-[290px]">
            <div className="absolute top-8 right-8 text-milk/5 pointer-events-none">
              <Quote size={56} className="fill-milk/10 stroke-none" />
            </div>

            {/* Testimonial Slides Container with Fluid/Generous Height */}
            <div className="relative min-h-[220px] sm:min-h-[160px] md:min-h-[130px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5 md:space-y-6 w-full"
                >
                  {/* Review Stars & Text */}
                  <div>
                    <div className="flex items-center gap-1 mb-2.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={16} className="fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="text-base sm:text-lg md:text-xl font-serif italic text-milk leading-relaxed">
                      "{testimonials[currentIndex].review}"
                    </p>
                  </div>

                  {/* Reviewer bio details - ALWAYS visible and formatted with high contrast */}
                  <div className="flex items-center gap-3 sm:gap-4 pt-4 border-t border-milk/15">
                    <img
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].name}
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover border border-accent-color/30"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-milk">
                        {testimonials[currentIndex].name}
                      </h4>
                      <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-sand/80">
                        <span>{testimonials[currentIndex].role}</span>
                        <span className="h-1 w-1 bg-milk/20 rounded-full" />
                        <span>{testimonials[currentIndex].date}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Slider Buttons */}
            <div className="flex items-center justify-end gap-3 mt-6 border-t border-milk/10 pt-4">
              <button
                onClick={handlePrev}
                className="bg-milk/10 hover:bg-milk/15 text-milk p-2.5 rounded-full transition-colors cursor-pointer border border-milk/5"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              
              <div className="text-xs font-mono text-sand/80 select-none px-1">
                {currentIndex + 1} / {testimonials.length}
              </div>

              <button
                onClick={handleNext}
                className="bg-milk/10 hover:bg-milk/15 text-milk p-2.5 rounded-full transition-colors cursor-pointer border border-milk/5"
                aria-label="Next Testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            
          </div>

          {/* Staggered Navigation dots indicator below testimonial card */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 transition-all duration-350 rounded-full cursor-pointer ${
                  currentIndex === idx ? 'w-8 bg-accent-color' : 'w-2 bg-milk/20 hover:bg-milk/40'
                }`}
                aria-label={`Go to Testimonial Slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
