import React from 'react';
import { MapPin, Clock, Phone, Navigation, ExternalLink, Calendar } from 'lucide-react';

export default function LocationHoursSection() {
  const address = "Shop No 58 & 59, G Block, Krushnakunj Building, Kudasan, Gandhinagar, Gujarat 382419";
  const mapQueryUrl = `https://maps.app.goo.gl/uhMD4BXFrSLFiP5d6`;

  return (
    <section id="contact" className="py-24 bg-vanilla/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent-color font-semibold tracking-widest text-xs uppercase block mb-3">
            Come Hang Out
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-heading tracking-tight mb-4">
            Location & 24/7 Service Hours
          </h2>
          <div className="h-1 w-16 bg-accent-color mx-auto mb-6 rounded-full" />
          <p className="text-body text-base md:text-lg">
            Located on the high-growth Airport–Gandhinagar Highway in Kudasan, Cafe Creamoholic is open 24 hours a day, 7 days a week. Drop by for early morning coffee, a full family dinner, or late-night cravings.
          </p>
        </div>

        {/* Info Blocks Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Info Cards (Address, Contact, Hours) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Address Card */}
            <div className="bg-milk p-6 rounded-custom border border-sand/40 shadow-sm flex items-start gap-4 hover:border-accent-color/40 transition-colors duration-300">
              <div className="p-3 bg-cream rounded-2xl text-accent-color shrink-0">
                <MapPin size={22} />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-wider uppercase text-primary mb-1">Our Location Address</h4>
                <p className="text-body text-xs sm:text-sm leading-relaxed mb-3">
                  {address}
                </p>
                <a
                  href={mapQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-accent-color font-bold hover:underline"
                >
                  Open in Google Maps <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-milk p-6 rounded-custom border border-sand/40 shadow-sm flex items-start gap-4 hover:border-accent-color/40 transition-colors duration-300">
              <div className="p-3 bg-cream rounded-2xl text-accent-color shrink-0">
                <Clock size={22} />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-wider uppercase text-primary mb-1">Working Hours</h4>
                <p className="text-body text-xs sm:text-sm leading-relaxed mb-1 font-semibold text-heading">
                  Monday – Sunday
                </p>
                <p className="text-body text-xs sm:text-sm mb-2">
                  Open 24 Hours / 7 Days
                </p>
                <span className="inline-block bg-beige/30 text-emerald-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider animate-pulse">
                  Operating 24/7
                </span>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-milk p-6 rounded-custom border border-sand/40 shadow-sm flex items-start gap-4 hover:border-accent-color/40 transition-colors duration-300">
              <div className="p-3 bg-cream rounded-2xl text-accent-color shrink-0">
                <Phone size={22} />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-wider uppercase text-primary mb-1">Quick Contact</h4>
                <p className="text-body text-xs sm:text-sm mb-1">
                  Have a quick question, franchise inquiry, or delivery request?
                </p>
                <a
                  href="tel:08980665597"
                  className="text-lg font-extrabold text-primary hover:text-accent-color font-mono transition-colors block"
                >
                  📞 08980665597
                </a>
              </div>
            </div>

          </div>

          {/* Column 2: Gorgeous stylized custom vector map representation */}
          <div className="lg:col-span-7 bg-milk rounded-custom border border-sand/50 shadow-md flex flex-col overflow-hidden min-h-[350px] relative group">
            
            {/* Custom stylized local map graphic */}
            <div className="w-full bg-cream/70 relative overflow-hidden flex items-center justify-center select-none flex-1 min-h-[250px]">
              
              {/* Interactive Vector Roads pattern */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                {/* Accent rivers/roads */}
                <path d="M 0,80 Q 150,140 500,80" stroke="#E9E2D8" strokeWidth="24" fill="none" />
                <path d="M 280,0 L 280,300" stroke="#E9E2D8" strokeWidth="24" fill="none" />
                <path d="M 120,0 Q 200,120 400,300" stroke="#E9E2D8" strokeWidth="12" fill="none" strokeDasharray="6,6" />
                
                {/* Local markings text */}
                <text x="20" y="40" fill="#B8AA9A" fontSize="9" fontWeight="bold" letterSpacing="0.1em">AIRPORT-GANDHINAGAR HWY</text>
                <text x="310" y="160" fill="#B8AA9A" fontSize="9" fontWeight="bold" letterSpacing="0.1em">KUDASAN AREA</text>
              </svg>

              {/* Glowing Coffee Cup Radar Pin */}
              <div 
                className="absolute z-10 flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
                style={{ top: '33.3%', left: '56%' }}
              >
                {/* Ping waves */}
                <div className="absolute -top-1 -left-1 w-8 h-8 bg-accent-color/40 rounded-full animate-ping" />
                <div className="relative w-6 h-6 bg-accent-color rounded-full border-2 border-milk flex items-center justify-center shadow-md">
                  <div className="h-2.5 w-2.5 bg-milk rounded-full" />
                </div>
                
                {/* Tiny banner */}
                <div className="bg-primary text-milk text-[10px] font-bold px-3 py-1 rounded-lg shadow-lg mt-2 whitespace-nowrap border border-accent-color/30 flex items-center gap-1 animate-pulse">
                  <span>☕ Cafe Creamoholic</span>
                </div>
              </div>

              {/* Gandhinagar label */}
              <div className="absolute bottom-4 left-4 bg-primary/20 backdrop-blur-sm text-heading text-[10px] uppercase tracking-wide px-3 py-1.5 rounded-full font-bold">
                📍 Krushnakunj Building, Kudasan
              </div>
            </div>

            {/* Call to action bar at the footer of the maps card */}
            <div className="p-5 bg-cream/30 border-t border-sand/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-0.5 text-center sm:text-left">
                <span className="text-xs text-muted font-bold block">FINDING THE CAFE?</span>
                <span className="text-xs text-body">Grab instant turn-by-turn directions directly or ring us up!</span>
              </div>
              
              <div className="flex gap-2 w-full sm:w-auto shrink-0 justify-center">
                <a
                  href={mapQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent-color text-milk px-5 py-2.5 rounded-full hover:bg-accent-hover font-semibold text-xs transition duration-300 flex items-center justify-center gap-1.5 shadow-sm shrink-0"
                >
                  <Navigation size={13} />
                  Get Directions
                </a>
                <a
                  href="tel:08980665597"
                  className="bg-primary text-milk px-5 py-2.5 rounded-full hover:bg-primary-light font-semibold text-xs transition duration-300 flex items-center justify-center gap-1.5 shadow-sm shrink-0"
                >
                  <Phone size={13} />
                  Call Now
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
