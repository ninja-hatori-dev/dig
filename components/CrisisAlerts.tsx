import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, Bell } from 'lucide-react';

export const CrisisAlerts: React.FC = () => {
  return (
    <section className="py-24 bg-white">
       <div className="container mx-auto px-4">
         <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
           <div>
             <span className="text-coral-500 font-bold tracking-wider text-sm uppercase mb-2 block">Real-Time Protection</span>
             <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900">Catch Crises in 4-6 Hours</h2>
             <p className="text-charcoal-600 mt-2 max-w-xl">Most brands discover viral negative content after it's too late. We alert you the same day.</p>
           </div>
           <div className="flex items-center gap-4 text-sm font-medium text-charcoal-500 bg-cream-100 px-4 py-2 rounded-lg">
             <Bell className="w-4 h-4 text-coral-600" />
             Avg client prevents $288K/year in losses
           </div>
         </div>

         <div className="grid lg:grid-cols-2 gap-8">
            {/* Negative Alert */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="border border-coral-100 bg-coral-50/50 rounded-xl p-6 shadow-sm hover:shadow-md transition-all"
            >
               <div className="flex items-start justify-between mb-6">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-coral-100 flex items-center justify-center text-coral-600">
                     <AlertTriangle className="w-5 h-5" />
                   </div>
                   <div>
                     <h3 className="font-bold text-charcoal-900">Viral Negative Content</h3>
                     <p className="text-xs text-charcoal-500">Detected 6 hours ago • Accelerating</p>
                   </div>
                 </div>
                 <span className="bg-coral-200 text-coral-800 text-xs font-bold px-2 py-1 rounded">URGENT</span>
               </div>
               
               <div className="bg-white rounded-lg p-4 border border-coral-100 mb-6">
                 <div className="flex gap-4 mb-4">
                   <div className="w-16 h-24 bg-charcoal-200 rounded flex-shrink-0"></div>
                   <div>
                     <p className="font-bold text-charcoal-900 text-sm">"Why I'm NEVER buying [Brand] again"</p>
                     <p className="text-charcoal-500 text-xs mt-1">@beautyguru • 340K Followers</p>
                     <div className="flex items-center gap-4 mt-2 text-xs">
                        <span className="font-bold text-charcoal-700">127K Views</span>
                        <span className="text-red-500">Allergic Reaction Claim</span>
                     </div>
                   </div>
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-charcoal-700">
                       <span>Authenticity</span>
                       <span>87% Genuine</span>
                    </div>
                    <div className="w-full bg-charcoal-100 h-1.5 rounded-full overflow-hidden">
                       <div className="bg-coral-500 w-[87%] h-full"></div>
                    </div>
                 </div>
               </div>

               <div className="space-y-3">
                 <p className="text-xs font-bold text-charcoal-500 uppercase">Recommended Actions</p>
                 <button className="w-full text-left px-4 py-3 bg-white border border-charcoal-200 rounded hover:bg-cream-50 text-sm flex items-center justify-between group">
                   <span>Contact creator (Template Ready)</span>
                   <span className="text-charcoal-400 group-hover:text-coral-600">→</span>
                 </button>
                 <button className="w-full text-left px-4 py-3 bg-white border border-charcoal-200 rounded hover:bg-cream-50 text-sm flex items-center justify-between group">
                   <span>Verify batch number #4492</span>
                   <span className="text-charcoal-400 group-hover:text-coral-600">→</span>
                 </button>
               </div>
            </motion.div>

            {/* Opportunity Alert */}
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="border border-orange-100 bg-orange-50/50 rounded-xl p-6 shadow-sm hover:shadow-md transition-all"
            >
               <div className="flex items-start justify-between mb-6">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                     <TrendingUp className="w-5 h-5" />
                   </div>
                   <div>
                     <h3 className="font-bold text-charcoal-900">Mega Creator Feature</h3>
                     <p className="text-xs text-charcoal-500">Detected 12 hours ago • High Engagement</p>
                   </div>
                 </div>
                 <span className="bg-orange-200 text-orange-800 text-xs font-bold px-2 py-1 rounded">OPPORTUNITY</span>
               </div>
               
               <div className="bg-white rounded-lg p-4 border border-orange-100 mb-6">
                 <div className="flex gap-4 mb-4">
                   <div className="w-16 h-24 bg-charcoal-200 rounded flex-shrink-0"></div>
                   <div>
                     <p className="font-bold text-charcoal-900 text-sm">"5 Products Worth The Hype"</p>
                     <p className="text-charcoal-500 text-xs mt-1">@lifestyleblogger • 2.3M Followers</p>
                     <div className="flex items-center gap-4 mt-2 text-xs">
                        <span className="font-bold text-charcoal-700">890K Views</span>
                        <span className="text-green-500">4.7% Engagement Rate 🔥</span>
                     </div>
                   </div>
                 </div>
                 <div className="bg-orange-50 p-2 rounded text-center">
                    <p className="text-orange-800 text-sm font-bold">$67K Revenue Potential</p>
                 </div>
               </div>

               <div className="space-y-3">
                 <p className="text-xs font-bold text-charcoal-500 uppercase">Recommended Actions</p>
                 <button className="w-full text-left px-4 py-3 bg-white border border-charcoal-200 rounded hover:bg-cream-50 text-sm flex items-center justify-between group">
                   <span>Boost with paid amplification</span>
                   <span className="text-charcoal-400 group-hover:text-coral-600">→</span>
                 </button>
                 <button className="w-full text-left px-4 py-3 bg-white border border-charcoal-200 rounded hover:bg-cream-50 text-sm flex items-center justify-between group">
                   <span>Request usage rights</span>
                   <span className="text-charcoal-400 group-hover:text-coral-600">→</span>
                 </button>
               </div>
            </motion.div>
         </div>
       </div>
    </section>
  );
};