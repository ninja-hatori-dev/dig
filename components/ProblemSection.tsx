import React from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, MessageSquare, Video, Mic, Smile, AlertTriangle } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-white overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900 mb-4">The Invisible 70% Problem</h2>
          <p className="text-lg text-charcoal-600 max-w-2xl mx-auto">
            Traditional social listening is blind to video content - the format driving 75% of all social posts in 2025.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto grid md:grid-cols-2 gap-8 md:gap-0 border border-charcoal-100 rounded-2xl overflow-hidden shadow-2xl bg-white">
          {/* Traditional Side */}
          <div className="p-8 md:p-12 bg-charcoal-50 relative group border-r border-charcoal-100">
            <div className="absolute top-4 left-4 flex items-center gap-2 text-charcoal-400">
              <EyeOff className="w-5 h-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">Traditional Tools</span>
            </div>
            
            <div className="mt-12 opacity-50 filter blur-[1px] transition-all duration-500 group-hover:blur-0 group-hover:opacity-70">
              <div className="aspect-[9/16] bg-charcoal-200 rounded-lg mx-auto max-w-[240px] p-4 flex flex-col justify-end">
                 <div className="h-4 bg-charcoal-300 rounded w-3/4 mb-2"></div>
                 <div className="h-4 bg-charcoal-300 rounded w-1/2"></div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <h3 className="text-xl font-bold text-charcoal-500 mb-2">Only Sees: Text</h3>
              <div className="flex justify-center gap-4 text-charcoal-400">
                 <div className="flex flex-col items-center">
                    <MessageSquare className="w-6 h-6 mb-1" />
                    <span className="text-xs">Captions</span>
                 </div>
                 <div className="flex flex-col items-center">
                    <span className="text-lg font-bold">#</span>
                    <span className="text-xs">Hashtags</span>
                 </div>
              </div>
              <p className="text-sm text-charcoal-400 mt-4 px-8">Misses the tone, the product usage, and the actual verbal review.</p>
            </div>
          </div>

          {/* DIG Side */}
          <div className="p-8 md:p-12 bg-white relative overflow-hidden">
            <div className="absolute inset-0 bg-coral-50/50 pointer-events-none" />
            <div className="absolute top-4 left-4 flex items-center gap-2 text-coral-600 z-10">
              <Eye className="w-5 h-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">DIG Intelligence</span>
            </div>

            <div className="mt-12 relative z-10">
               <motion.div 
                 className="aspect-[9/16] bg-charcoal-900 rounded-lg mx-auto max-w-[240px] relative overflow-hidden shadow-xl"
                 whileHover={{ scale: 1.02 }}
               >
                 <img src="https://picsum.photos/400/700" alt="Video content" className="object-cover w-full h-full opacity-80" />
                 
                 {/* Analysis Overlays */}
                 <motion.div 
                   className="absolute top-10 right-4 bg-coral-500 text-white text-[10px] px-2 py-1 rounded shadow-lg"
                   initial={{ x: 20, opacity: 0 }}
                   whileInView={{ x: 0, opacity: 1 }}
                   transition={{ delay: 0.2 }}
                 >
                   Detected: Serum Bottle
                 </motion.div>
                 
                 <motion.div 
                   className="absolute bottom-20 left-4 bg-orange-500 text-white text-[10px] px-2 py-1 rounded shadow-lg"
                   initial={{ x: -20, opacity: 0 }}
                   whileInView={{ x: 0, opacity: 1 }}
                   transition={{ delay: 0.4 }}
                 >
                   Sentiment: Frustrated 😠
                 </motion.div>

                 <motion.div 
                   className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm text-white text-[10px] p-2 rounded"
                   initial={{ y: 20, opacity: 0 }}
                   whileInView={{ y: 0, opacity: 1 }}
                   transition={{ delay: 0.6 }}
                 >
                   "The texture is too sticky..."
                 </motion.div>
               </motion.div>
            </div>

            <div className="mt-8 text-center relative z-10">
              <h3 className="text-xl font-bold text-coral-600 mb-2">Analyzes: Everything</h3>
              <div className="flex justify-center gap-6 text-coral-500">
                 <div className="flex flex-col items-center">
                    <Video className="w-6 h-6 mb-1" />
                    <span className="text-xs">Visuals</span>
                 </div>
                 <div className="flex flex-col items-center">
                    <Mic className="w-6 h-6 mb-1" />
                    <span className="text-xs">Speech</span>
                 </div>
                 <div className="flex flex-col items-center">
                    <Smile className="w-6 h-6 mb-1" />
                    <span className="text-xs">Emotion</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Hidden Costs */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Viral Risk", cost: "$50K/mo revenue risk", icon: AlertTriangle, desc: "Negative reviews you can't see." },
            { title: "Competitor Blindness", cost: "Strategy Gaps", icon: EyeOff, desc: "You don't know why they win." },
            { title: "Wasted Ads", cost: "Low ROI", icon: MessageSquare, desc: "Paid influencers vs organic." },
            { title: "Product Flaws", cost: "High Returns", icon: Video, desc: "Usage issues seen in video only." },
          ].map((item, i) => (
             <div key={i} className="bg-cream-50 p-6 rounded-xl border border-cream-200 shadow-sm hover:shadow-md transition-shadow">
               <div className="w-10 h-10 bg-coral-50 text-coral-500 rounded-full flex items-center justify-center mb-4">
                 <item.icon className="w-5 h-5" />
               </div>
               <h4 className="font-bold text-charcoal-900">{item.title}</h4>
               <p className="text-coral-600 font-semibold text-sm mt-1">{item.cost}</p>
               <p className="text-charcoal-500 text-xs mt-2">{item.desc}</p>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};