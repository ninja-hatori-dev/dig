import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, BarChart2, Radio, CheckCircle2 } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';

const platformData = [
  { name: 'TikTok', value: 45, color: '#ff6b5b' }, // Coral
  { name: 'YouTube', value: 30, color: '#ff8c42' }, // Orange
  { name: 'Reels', value: 20, color: '#e0e0e0' }, // Light Gray
  { name: 'Shorts', value: 5, color: '#888888' }, // Charcoal
];

const trendData = [
  { time: '10am', value: 20 },
  { time: '12pm', value: 45 },
  { time: '2pm', value: 30 },
  { time: '4pm', value: 80 },
  { time: '6pm', value: 55 },
  { time: '8pm', value: 90 },
];

export const IntelligenceLayer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'analysis' | 'platforms' | 'monitoring'>('analysis');

  return (
    <section id="intelligence" className="py-24 bg-charcoal-900 text-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Video-First Intelligence</h2>
          <p className="text-charcoal-300 max-w-2xl mx-auto">
            The only platform analyzing what's INSIDE videos, not just captions.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { id: 'analysis', label: 'Deep Video Analysis', icon: Video },
            { id: 'platforms', label: 'Platform Coverage', icon: BarChart2 },
            { id: 'monitoring', label: 'Real-Time Monitoring', icon: Radio },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-coral-500 text-white shadow-lg shadow-coral-900/50'
                  : 'bg-charcoal-800 text-charcoal-400 hover:bg-charcoal-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="max-w-6xl mx-auto bg-charcoal-800 rounded-2xl overflow-hidden border border-charcoal-700 min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === 'analysis' && (
              <motion.div
                key="analysis"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid lg:grid-cols-2 h-full"
              >
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-6">What We Track That Others Miss</h3>
                  <ul className="space-y-4">
                    {[
                      { title: "Spoken Words", desc: "AI transcription of what creators SAY" },
                      { title: "Visual Product Detection", desc: "Recognizes your packaging on screen" },
                      { title: "Emotional Sentiment", desc: "Detects sarcasm vs genuine enthusiasm" },
                      { title: "On-Screen Text (OCR)", desc: "Reads prices, claims, and comparisons" },
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-coral-400 shrink-0" />
                        <div>
                          <p className="font-semibold text-white">{item.title}</p>
                          <p className="text-charcoal-400 text-sm">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative bg-charcoal-950 p-8 flex items-center justify-center">
                   {/* Simulated Analysis Visual */}
                   <div className="relative w-64 aspect-[9/16] bg-charcoal-800 rounded-xl overflow-hidden border border-charcoal-700">
                     <img src="https://picsum.photos/300/600" alt="Analysis" className="w-full h-full object-cover opacity-60" />
                     <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent" />
                     
                     <div className="absolute top-1/4 left-4 right-4 h-12 border-2 border-coral-500/50 rounded flex items-center justify-center">
                        <span className="bg-coral-600 text-[10px] px-1 rounded absolute -top-2 left-2">Product Detected</span>
                     </div>
                     
                     <div className="absolute bottom-4 left-4 right-4 bg-charcoal-900/90 p-3 rounded-lg border border-charcoal-700">
                       <div className="flex items-center justify-between text-xs mb-2">
                         <span className="text-charcoal-400">Transcript</span>
                         <span className="text-coral-400">98% Conf</span>
                       </div>
                       <p className="text-xs text-charcoal-200">"...honestly the <span className="text-coral-400 bg-coral-400/10 px-1 rounded">hydration</span> is amazing but the <span className="text-red-400 bg-red-400/10 px-1 rounded">pump is broken</span>..."</p>
                     </div>
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'platforms' && (
              <motion.div
                key="platforms"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-12 grid lg:grid-cols-3 gap-8 items-center"
              >
                 <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
                    {[
                      { name: 'TikTok', vol: 'High Vol', desc: 'Dupe culture, unboxings, viral trends.' },
                      { name: 'YouTube', vol: 'High Depth', desc: 'Long-form reviews, tutorials, comparisons.' },
                      { name: 'IG Reels', vol: 'Aesthetic', desc: 'Lifestyle integration, influencer polish.' },
                      { name: 'Shorts', vol: 'Growing', desc: 'Quick demos, rapidfire reviews.' },
                    ].map((p, i) => (
                      <div key={i} className="bg-charcoal-700/50 p-6 rounded-xl border border-charcoal-600 hover:border-coral-500 transition-colors">
                        <h4 className="font-bold text-xl mb-2">{p.name}</h4>
                        <span className="text-xs font-semibold bg-coral-500/20 text-coral-300 px-2 py-1 rounded">{p.vol}</span>
                        <p className="text-charcoal-400 text-sm mt-4">{p.desc}</p>
                      </div>
                    ))}
                 </div>
                 <div className="bg-charcoal-700/30 p-6 rounded-xl border border-charcoal-600 flex flex-col items-center">
                    <h4 className="font-bold mb-4 text-center">Share of Voice</h4>
                    <div className="w-48 h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={platformData}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {platformData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                            itemStyle={{ color: '#fff' }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap gap-2 justify-center mt-4 text-xs text-charcoal-300">
                       {platformData.map((p, i) => (
                          <div key={i} className="flex items-center gap-1">
                             <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }}></div>
                             {p.name}
                          </div>
                       ))}
                    </div>
                 </div>
              </motion.div>
            )}

            {activeTab === 'monitoring' && (
              <motion.div
                 key="monitoring"
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -10 }}
                 className="p-8 lg:p-12"
              >
                 <div className="grid lg:grid-cols-3 gap-8">
                    <div className="col-span-2 space-y-6">
                       <h3 className="text-2xl font-bold">Brand Health Dashboard</h3>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="bg-charcoal-700/30 p-4 rounded-lg border border-charcoal-600">
                             <span className="text-sm text-charcoal-400">Sentiment Score</span>
                             <div className="text-3xl font-bold text-coral-400 mt-1">78%</div>
                             <div className="w-full bg-charcoal-600 h-1 mt-2 rounded-full overflow-hidden">
                                <div className="bg-coral-400 h-full w-[78%]"></div>
                             </div>
                          </div>
                          <div className="bg-charcoal-700/30 p-4 rounded-lg border border-charcoal-600">
                             <span className="text-sm text-charcoal-400">Viral Velocity</span>
                             <div className="text-3xl font-bold text-orange-400 mt-1">High</div>
                             <p className="text-xs text-charcoal-400 mt-1">2 videos &gt; 100k views today</p>
                          </div>
                       </div>
                       
                       <div className="bg-charcoal-700/30 p-4 rounded-lg border border-charcoal-600 h-48">
                          <h4 className="text-sm font-semibold mb-2 text-charcoal-300">Mention Velocity (Last 12h)</h4>
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData}>
                              <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#ff8c42" stopOpacity={0.8}/>
                                  <stop offset="95%" stopColor="#ff8c42" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10}} />
                              <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10}} />
                              <Tooltip contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }} />
                              <Area type="monotone" dataKey="value" stroke="#ff8c42" fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                          </ResponsiveContainer>
                       </div>
                    </div>
                    
                    <div className="bg-charcoal-950 rounded-xl border border-charcoal-700 p-6">
                       <h4 className="font-semibold mb-4 flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                         Live Feed
                       </h4>
                       <div className="space-y-3">
                          {[1,2,3,4].map((_, i) => (
                            <div key={i} className="flex gap-3 text-xs border-b border-charcoal-800 pb-3 last:border-0">
                               <div className="w-8 h-8 rounded bg-charcoal-800 flex-shrink-0"></div>
                               <div>
                                  <p className="text-charcoal-300 line-clamp-1">"Why I stopped using..."</p>
                                  <p className="text-charcoal-500">2m ago • TikTok</p>
                               </div>
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};