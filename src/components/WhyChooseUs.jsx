import React from 'react';
import { motion } from 'motion/react';
import { whyChooseUs } from '../data';
import { Coffee, Utensils, Sparkles, Star, UserCheck, Heart, Clock, Layout } from 'lucide-react';

export default function WhyChooseUsSection() {
  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'Coffee':
        return <Coffee className="h-6 w-6 text-latte" />;
      case 'Utensils':
        return <Utensils className="h-6 w-6 text-latte" />;
      case 'Sparkles':
        return <Sparkles className="h-6 w-6 text-latte" />;
      case 'Star':
        return <Star className="h-6 w-6 text-latte fill-latte" />;
      case 'UserCheck':
        return <UserCheck className="h-6 w-6 text-latte" />;
      case 'Heart':
        return <Heart className="h-6 w-6 text-latte fill-latte" />;
      case 'Clock':
        return <Clock className="h-6 w-6 text-latte" />;
      case 'Layout':
        return <Layout className="h-6 w-6 text-latte" />;
      default:
        return <Coffee className="h-6 w-6 text-latte" />;
    }
  };

  return (
    <section id="why-us" className="py-24 bg-primary-dark text-milk relative overflow-hidden">
      {/* Decorative background elements and glowing accent nodes */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent-color/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-latte/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(#FFFDF9_0.8px,transparent_0.8px)] [background-size:24px_24px] opacity-5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-latte font-semibold tracking-widest text-xs uppercase block mb-3">
            What Sets Us Apart
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-milk tracking-tight mb-4">
            Why People Love Cafe Creamoholic
          </h2>
          <div className="h-1 w-16 bg-latte mx-auto mb-6 rounded-full" />
          <p className="text-sand/80 text-base md:text-lg">
            We are more than a quick stop. Experience Gandhinagar's favorite 24/7 chocolate-themed sanctuary, where rich shakes, hot comfort foods, and beautiful smiles await at any hour.
          </p>
        </div>

        {/* Feature Grid with Luxury Dark Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChooseUs.map((feature, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={feature.id}
              className="bg-milk/[0.03] p-8 rounded-custom border border-milk/10 shadow-2xl backdrop-blur-md hover:bg-milk/[0.07] hover:border-latte/30 transition-all duration-500 hover:-translate-y-1.5 flex flex-col items-start group"
            >
              {/* Icon Container with subtle glass background */}
              <div className="p-4 rounded-2xl bg-milk/5 group-hover:bg-latte/20 transition-colors duration-350 mb-6">
                {renderIcon(feature.iconName)}
              </div>

              {/* Feature Details */}
              <h3 className="text-xl font-bold font-serif text-milk mb-3 group-hover:text-latte transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-sand/75 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
