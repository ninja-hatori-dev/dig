import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full overflow-hidden bg-cream-50 pt-32 pb-20 lg:pt-48 lg:pb-32">
      {/* Dynamic Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 p-4 transform -rotate-6 scale-110">
           {Array.from({ length: 24 }).map((_, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0 }}
               animate={{ opacity: [0.2, 0.5, 0.2] }}
               transition={{ duration: 4, delay: i * 0.1, repeat: Infinity }}
               className="aspect-[9/16] rounded-lg bg-orange-200"
             />
           ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-cream-50 via-cream-50/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-coral-50 border border-coral-200 text-coral-600 text-sm font-medium mb-6">
            Social Video Intelligence
          </span>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-charcoal-900 mb-6 tracking-tight leading-tight">
            See The <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral-400 to-orange-500">70% of Social Media</span><br className="hidden md:block" />
          </h1>
          
          <p className="text-lg md:text-xl text-charcoal-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            While others track hashtags and captions, DIG analyzes what's <strong className="text-charcoal-900">ACTUALLY happening</strong> inside 90% of social video content - where your customers really talk about your products.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button 
              size="xl" 
              rightIcon={<ArrowRight className="w-5 h-5" />} 
              className="w-full sm:w-auto animate-pulse-slow"
              onClick={scrollToFeatures}
            >
              Get Your Free Video Audit
            </Button>
            <Button 
              variant="secondary" 
              size="xl" 
              leftIcon={<Play className="w-5 h-5 fill-charcoal-900" />} 
              className="w-full sm:w-auto"
              onClick={scrollToFeatures}
            >
              Watch 2-Min Demo
            </Button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream-50 to-transparent pointer-events-none" />
    </section>
  );
};