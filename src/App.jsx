/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MenuHighlights from './components/MenuHighlights';
import WhyChooseUsSection from './components/WhyChooseUs';
import GallerySection from './components/Gallery';
import TestimonialsSection from './components/Testimonials';
import LocationHoursSection from './components/LocationHours';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import Logo from './components/Logo';
import { Sparkles, ChevronRight, MessageSquare, Coffee, Instagram, Clock } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Interactive IntersectionObserver for Scroll Spying
  useEffect(() => {
    const sectionIds = ['home', 'about', 'menu', 'why-us', 'gallery', 'testimonials', 'contact'];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200; // Offset for better transition triggers
      
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="font-sans antialiased min-h-screen bg-milk text-body relative selection:bg-accent-color selection:text-milk">
      
      {/* Sticky Header */}
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      {/* 1. Hero Section (Redesigned with dark, elegant, premium coffee shop canvas inspired by reference) */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-primary text-milk"
      >
        {/* Background ambient lighting and dark overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1920"
            alt="Warm ambient coffee house counter background"
            className="w-full h-full object-cover opacity-20 saturate-[0.6] scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Multi-layered gradient mask to blend to dark coffee brown on the left and bottom */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/40 to-[#16100d]" />
          {/* Subtle warm light glow coming from top right (mimicking Edison bulbs) */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-color/10 rounded-full blur-[120px] pointer-events-none" />
        </div>

        {/* Dynamic floating leaf SVGs in the left margin (mimicking the reference image's artwork) */}
        <div className="absolute left-0 top-1/4 -translate-y-12 -translate-x-12 opacity-15 md:opacity-20 pointer-events-none select-none z-10">
          <svg width="240" height="420" viewBox="0 0 240 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-latte stroke-current">
            <path d="M10 400C60 350 80 280 40 210C20 180 50 120 90 140C120 150 100 210 70 230C120 180 180 120 200 160C220 200 160 230 110 250C160 210 210 230 220 270C230 310 170 320 120 300C150 310 180 350 150 380C120 410 90 350 80 320" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M40 210C65 170 95 130 110 70C120 30 150 10 170 40C190 70 150 110 120 120" strokeWidth="1" strokeDasharray="3 3"/>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Rich storytelling copy & Elegant Title */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8 flex flex-col items-start text-left">
              
              {/* Brand tag display */}
              <div className="space-y-1">
                <span className="text-[11px] font-mono tracking-[0.3em] font-semibold text-latte uppercase block">
                  CAFE CREAMOHOLIC
                </span>
                <span className="text-[9px] font-sans tracking-[0.2em] text-sand/65 uppercase block">
                  24-HOUR CAFE & RESTAURANT
                </span>
              </div>

              {/* Tagline label */}
              <span className="font-sans text-xs md:text-sm font-semibold tracking-widest text-[#FFFDF9]/60 uppercase block">
                ARTISAN COFFEE. MOMENTS THAT MATTER.
              </span>

              {/* Main Headline in Majestic Playfair Display font */}
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif text-[#FFFDF9] tracking-tight font-extrabold leading-[1.1]">
                Elegance in <br />
                <span className="italic font-normal text-latte">Every Cup.</span>
              </h2>

              {/* Subheading copy */}
              <p className="text-sand/85 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl font-sans font-light">
                Handcrafted specialty coffee, freshly baked buns, sourdough pizzas, and cozy atmospheres — meticulously designed for your everyday moment of indulgence.
              </p>

              {/* Gold/Bronze Pill Button CTA */}
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2">
                <button
                  onClick={() => handleNavigate('menu')}
                  className="w-full sm:w-auto bg-latte hover:bg-latte/90 text-[#16100d] px-8 py-4 rounded-xl text-xs sm:text-sm font-extrabold tracking-widest uppercase transition-all duration-300 hover:-translate-y-0.5 shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore Our Menu</span>
                  <ChevronRight size={14} />
                </button>

                <button
                  onClick={() => handleNavigate('contact')}
                  className="w-full sm:w-auto border border-[#FFFDF9]/20 hover:border-[#FFFDF9]/60 text-milk hover:bg-milk/5 px-8 py-4 rounded-xl text-xs sm:text-sm font-extrabold tracking-widest uppercase transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles size={14} className="text-latte" />
                  <span>Book a Table</span>
                </button>
              </div>

              {/* Luxury Feature Badges (3 cols with clean divider bars) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-sand/15 w-full max-w-2xl">
                
                {/* Badge 1 */}
                <div className="space-y-1.5 text-left">
                  <div className="flex items-center gap-2">
                    <div className="text-latte p-1 bg-latte/10 rounded-lg">
                      <Coffee size={16} />
                    </div>
                    <span className="text-xs font-bold text-milk uppercase tracking-wider">
                      Thick Shakes
                    </span>
                  </div>
                  <p className="text-[11px] text-sand/65 leading-normal">
                    Indulgent, ultra-thick specialty shakes & rich hot chocolate.
                  </p>
                </div>

                {/* Vertical Divider Bar on sm+ */}
                <div className="space-y-1.5 text-left sm:border-l sm:border-sand/15 sm:pl-6">
                  <div className="flex items-center gap-2">
                    <div className="text-latte p-1 bg-latte/10 rounded-lg">
                      <Sparkles size={14} />
                    </div>
                    <span className="text-xs font-bold text-milk uppercase tracking-wider">
                      Comfort Foods
                    </span>
                  </div>
                  <p className="text-[11px] text-sand/65 leading-normal">
                    Signature butter masala pizzas, garlic breads & local favorites.
                  </p>
                </div>

                {/* Vertical Divider Bar on sm+ */}
                <div className="space-y-1.5 text-left sm:border-l sm:border-sand/15 sm:pl-6">
                  <div className="flex items-center gap-2">
                    <div className="text-latte p-1 bg-latte/10 rounded-lg">
                      <Clock size={16} />
                    </div>
                    <span className="text-xs font-bold text-milk uppercase tracking-wider">
                      24/7 Sanctuary
                    </span>
                  </div>
                  <p className="text-[11px] text-sand/65 leading-normal">
                    Satisfying your midnight study or late-night cravings.
                  </p>
                </div>

              </div>

            </div>

            {/* Right Column: Embedded visual frames showing glorious food & latte art with edison-warm look */}
            <div className="lg:col-span-5 relative h-[380px] sm:h-[480px] flex items-center justify-center">
              
              {/* Gold wireframe concentric circles behind cards */}
              <div className="absolute w-[320px] h-[320px] rounded-full border border-latte/15 animate-[spin_60s_linear_infinite]" />
              <div className="absolute w-[240px] h-[240px] rounded-full border border-dashed border-latte/10" />

              {/* Floating ambient cafe art card (Edison warm look) */}
              <div className="absolute top-4 left-4 w-[75%] h-[75%] rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 border border-sand/10">
                <img
                  src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600"
                  alt="Cappuccino Latte Art with flawless foam"
                  className="w-full h-full object-cover saturate-[1.1] contrast-[1.05]"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
              </div>

              {/* Floating croissant item detail card */}
              <div className="absolute bottom-4 right-4 w-[55%] h-[55%] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] transform -rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-[#16100d] z-10">
                <img
                  src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=500"
                  alt="Gourmet freshly baked buttery warm croissants"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
              </div>

              {/* Rating validation badge floating in coffee container */}
              <div className="absolute top-2/3 left-0 bg-primary-dark/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-2xl border border-sand/10 z-20 flex items-center gap-2 hover:scale-105 transition-transform duration-300 max-w-[170px]">
                <div className="text-gold text-xs leading-none shrink-0">★★★★★</div>
                <span className="h-3.5 w-px bg-sand/20" />
                <span className="text-[10px] text-milk font-semibold uppercase tracking-wider">4.2 Stars</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 2. About Cafe Creamoholic */}
      <section id="about" className="py-24 bg-milk relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Storytelling Side */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-accent-color font-semibold tracking-widest text-xs uppercase block mb-2">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif text-heading tracking-tight leading-tight">
                Crafted for Conversations, Shakes & Community
              </h2>
              <div className="h-1 w-16 bg-accent-color rounded-full mb-6" />

              <p className="text-body text-base leading-relaxed">
                Cafe Creamoholic is more than just a cafe—it's a destination where people gather to create memories. Located in Kudasan, Gandhinagar, our cafe combines a vibrant warm ambiance, signature thick shakes, hot Italian cooking, North Indian food, and exceptional hospitality to create an experience that keeps guests coming back.
              </p>

              <p className="text-body text-sm sm:text-base leading-relaxed">
                Inspired by the idea that every dining moment should feel special, we focus on serving high quality gourmet foods and beautiful beverages in an inviting chocolate-themed environment where conversations flow naturally and every visit feels like home.
              </p>

              <blockquote className="border-l-4 border-accent-color pl-5 py-2 my-2 font-serif italic text-lg text-primary">
                "Crafted with love. Open 24/7."
              </blockquote>

              <p className="text-body text-xs sm:text-sm">
                From casual coffee meetups and study session hours to late-night birthday celebrations, Cafe Creamoholic is designed for every memorable moment.
              </p>

              <div className="pt-4 flex items-center gap-6">
                <div className="text-center">
                  <span className="block text-3xl font-bold text-primary font-serif">100%</span>
                  <span className="text-[10px] text-muted uppercase tracking-wider font-semibold">Arabica Blend</span>
                </div>
                <div className="h-8 w-px bg-sand" />
                <div className="text-center">
                  <span className="block text-3xl font-bold text-primary font-serif">Fresh</span>
                  <span className="text-[10px] text-muted uppercase tracking-wider font-semibold">Baked Daily</span>
                </div>
              </div>
            </div>

            {/* Redesigned Editorial Offset Collage on Right - Completely different from Banner's floating circles */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[460px] lg:pl-10">
              
              {/* Textured backing panel */}
              <div className="absolute inset-0 bg-cream/30 rounded-[3rem] border border-sand/30 transform -rotate-1 pointer-events-none -z-10" />
              
              {/* Large, glorious vertical portrait of pure craft brewing setup */}
              <div className="relative w-4/5 max-w-[340px] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-sand/30 group">
                <img
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800"
                  alt="Artisanal slow drip coffee extraction"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16100d]/60 via-transparent to-transparent flex items-end p-6">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-widest text-[#FFFDF9]/90 block uppercase">Artisanal Extraction</span>
                    <h3 className="text-sm font-serif font-bold text-[#FFFDF9]">Pristine Pour-Over Drips</h3>
                  </div>
                </div>
              </div>

              {/* Offset Museum-style Card overlapping the main image */}
              <div className="absolute -bottom-4 right-2 lg:-right-4 bg-[#16100d] text-milk p-6 rounded-3xl border border-[#FFFDF9]/10 shadow-[0_20px_40px_rgba(0,0,0,0.3)] max-w-[240px] space-y-3 transform lg:translate-x-4">
                <div className="flex items-center gap-1.5 text-latte">
                  <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[9px] font-mono tracking-widest uppercase font-bold">OPEN 24/7 | KUDASAN</span>
                </div>
                
                <h4 className="text-xs sm:text-sm font-bold font-serif text-[#FFFDF9] leading-snug">
                  24/7 Shake & Food Sanctuary
                </h4>
                
                <p className="text-[11px] text-sand/70 leading-relaxed font-sans">
                  Serving amazing thick shakes, hot fast food, custom chocolates, and delicious main dishes at any hour of the day.
                </p>

                <div className="pt-1.5 border-t border-sand/15 flex items-center justify-between text-[10px] text-sand/55 font-mono">
                  <span>ESTD 2021</span>
                  <span className="text-latte font-bold">4.2 RATING</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. Signature Menu Highlights Section */}
      <MenuHighlights />

      {/* 4. Why Choose Us feature section */}
      <WhyChooseUsSection />

      {/* 5. Signature Experience storytelling card block */}
      <section className="py-24 bg-gradient-to-b from-cream to-sand/20 text-heading relative overflow-hidden border-y border-sand/30">
        {/* Ambient grids background */}
        <div className="absolute inset-0 bg-[radial-gradient(#C67B3D_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-[0.06]" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="text-accent-color font-bold tracking-widest text-xs uppercase block">
            Cafe Creamoholic Philosophy
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif tracking-tight leading-tight text-primary-dark max-w-3xl mx-auto">
            A Place Where Memories Are Cherished
          </h2>
          <div className="h-1 w-16 bg-accent-color mx-auto rounded-full" />
          
          <p className="text-base sm:text-lg text-body max-w-3xl mx-auto leading-relaxed font-light">
            At Cafe Creamoholic, we believe a great cafe experience is about more than food and shakes. It's about creating a space where laughter is shared, celebrations are hosted, and meaningful connections are made around the clock. Every detail—from our carefully curated, fully loaded menu to our cozy dual-concept chocolate-inspired seating—is designed to make your visit comforting and memorable at any hour.
          </p>

          <div className="pt-4">
            <span className="inline-block bg-accent-color/10 px-6 py-2.5 rounded-full text-xs font-bold text-accent-color tracking-wider uppercase border border-accent-color/20">
              Baked with Love. Brewed with Passion.
            </span>
          </div>
        </div>
      </section>

      {/* 6. Gallery Experience Grid */}
      <GallerySection />

      {/* 7. Ambience Section highlighting interior comfort */}
      <section className="py-24 bg-milk relative border-t border-sand/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left side column: High res Image illustrating cozy seating */}
            <div className="relative rounded-custom overflow-hidden aspect-[4/3] sm:aspect-square shadow-xl bg-primary/10 order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800"
                alt="Cozy ambient cafe wooden tables"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 text-milk">
                <span className="text-xs text-latte font-mono uppercase tracking-widest">Kudasan, Gandhinagar</span>
                <h4 className="text-lg font-serif font-bold">Thoughtfully Designed Seating</h4>
              </div>
            </div>

            {/* Right side text of Ambience */}
            <div className="space-y-6 order-1 lg:order-2">
              <span className="text-accent-color font-semibold tracking-widest text-xs uppercase block">
                The Cafe Creamoholic Ambience
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif text-heading tracking-tight leading-tight">
                The Perfect Cafe Vibe
              </h2>
              <div className="h-1 w-16 bg-accent-color rounded-full mb-6" />

              <p className="text-body text-base leading-relaxed">
                Designed to offer comfort, visual delight, and energy, Cafe Creamoholic creates the perfect environment for every occasion. Whether you're planning a late-night celebration, an intensive midnight study session, a friendly coffee hangout, or simply craving sweet chocolate indulgence, you'll find our warm dual-concept space inviting you in.
              </p>

              <p className="text-body text-sm leading-relaxed">
                Experience thoughtfully designed interiors, cozy seating, and a welcoming atmosphere that turns every visit into a memorable experience.
              </p>

              <div className="pt-4 grid grid-cols-2 gap-4">
                <div className="bg-cream/45 p-4 rounded-2xl border border-sand/30 flex items-center gap-3">
                  <Coffee className="text-accent-color shrink-0" size={20} />
                  <span className="text-xs font-bold text-primary uppercase tracking-wide">Silent Study Spots</span>
                </div>
                <div className="bg-cream/45 p-4 rounded-2xl border border-sand/30 flex items-center gap-3">
                  <MessageSquare className="text-accent-color shrink-0" size={20} />
                  <span className="text-xs font-bold text-primary uppercase tracking-wide">Friendly Meetups</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. Reviews and Testimonials sliding panel */}
      <TestimonialsSection />

      {/* 9. Instagram Grid Feed section illustrating real journey */}
      <section className="py-24 bg-vanilla/15 relative border-y border-sand/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section heading */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent-color font-semibold tracking-widest text-xs uppercase block mb-2">
              Stay Connected
            </span>
            <h2 className="text-3xl font-serif text-heading tracking-tight">
              Follow Our Cafe Journey
            </h2>
            <p className="text-xs font-bold text-primary tracking-widest mt-1 block font-mono uppercase bg-beige/40 px-3 py-1.5 rounded-full w-fit mx-auto select-all cursor-pointer">
              📸 @_creamoholiccafe_gandhinagar
            </p>
            <div className="h-0.5 w-12 bg-accent-color mx-auto mt-4 rounded-full" />
          </div>

          {/* Interactive Instagram grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            {/* Post 1 */}
            <div className="relative rounded-2xl pb-[100%] overflow-hidden group cursor-pointer border border-sand bg-primary/10">
              <img
                src="https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&q=80&w=400"
                alt="Brewing espresso"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary-dark/50 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <Instagram className="text-milk" size={24} />
              </div>
            </div>

            {/* Post 2 */}
            <div className="relative rounded-2xl pb-[100%] overflow-hidden group cursor-pointer border border-sand bg-primary/10">
              <img
                src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=400"
                alt="Friends having cocoa"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary-dark/50 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <Instagram className="text-milk" size={24} />
              </div>
            </div>

            {/* Post 3 */}
            <div className="relative rounded-2xl pb-[100%] overflow-hidden group cursor-pointer border border-sand bg-primary/10">
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400"
                alt="Pizza on counter"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary-dark/50 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <Instagram className="text-milk" size={24} />
              </div>
            </div>

            {/* Post 4 */}
            <div className="relative rounded-2xl pb-[100%] overflow-hidden group cursor-pointer border border-sand bg-primary/10">
              <img
                src="https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400"
                alt="Decadent dessert"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary-dark/50 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <Instagram className="text-milk" size={24} />
              </div>
            </div>

          </div>

          <p className="text-center text-xs text-muted mt-8 max-w-sm mx-auto leading-relaxed select-none">
            Where moments are cherished, laughter is shared, and every single sip tells an unforgettable story.
          </p>

        </div>
      </section>

      {/* 10. Location map & opening hours */}
      <LocationHoursSection />

      {/* 11. Custom Contact form details */}
      <section className="bg-vanilla/15 border-t border-sand/40">
        <ContactForm />
      </section>

      {/* 12. Footer with brand layout links */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
