import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell } from 'recharts';
import { Users, TrendingUp, Target, Search, ShieldCheck, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';

const competitorData = [
  { subject: 'Volume', A: 120, B: 110, fullMark: 150 },
  { subject: 'Engagement', A: 98, B: 130, fullMark: 150 },
  { subject: 'Sentiment', A: 86, B: 130, fullMark: 150 },
  { subject: 'Virality', A: 99, B: 100, fullMark: 150 },
  { subject: 'Authenticity', A: 85, B: 90, fullMark: 150 },
  { subject: 'Conversion', A: 65, B: 85, fullMark: 150 },
];

const campaignData = [
  { day: 'Day 1', organic: 400, paid: 240 },
  { day: 'Day 2', organic: 300, paid: 139 },
  { day: 'Day 3', organic: 500, paid: 980 }, // Launch
  { day: 'Day 4', organic: 880, paid: 800 }, // Halo effect
  { day: 'Day 5', organic: 900, paid: 600 },
  { day: 'Day 6', organic: 950, paid: 400 },
  { day: 'Day 7', organic: 1100, paid: 300 },
];

const influencerData = [
  { name: '@sarah.styles', followers: '145K', eng: '8.2%', trust: 94, score: 92 },
  { name: '@tech_guru', followers: '890K', eng: '1.4%', trust: 45, score: 38 },
  { name: '@eco_living', followers: '52K', eng: '12.5%', trust: 98, score: 96 },
];

type UseCase = 'competitor' | 'influencer' | 'campaign';

export const DashboardPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<UseCase>('competitor');

  const tabs: { id: UseCase; label: string; icon: React.ElementType }[] = [
    { id: 'competitor', label: 'Competitor Intelligence', icon: Target },
    { id: 'influencer', label: 'Influencer Discovery', icon: Search },
    { id: 'campaign', label: 'Campaign Analysis', icon: TrendingUp },
  ];

  const content = {
    competitor: {
      heading: "Know What Competitors Are Doing",
      subhead: "See their video strategy before they dominate your market.",
      metricTitle: "Head-to-Head",
      metricSub: "Video Volume / Week",
      metricValue: "-30% vs Comp A",
      metricTrend: "down",
    },
    influencer: {
      heading: "Find The Right Influencers, Fast",
      subhead: "Discover and vet micro-influencers based on real engagement data, not vanity metrics.",
      metricTitle: "Discovery Pipeline",
      metricSub: "Qualified Partners",
      metricValue: "12 High-Intent",
      metricTrend: "up",
    },
    campaign: {
      heading: "Measure Your Campaign's Real Impact",
      subhead: "Track product launches and campaign performance with the 'Halo Effect' across social platforms.",
      metricTitle: "Campaign Halo",
      metricSub: "Organic Lift",
      metricValue: "+215% Post-Ad",
      metricTrend: "up",
    }
  };

  return (
    <section className="py-24 bg-cream-50 border-y border-charcoal-200 scroll-mt-24" id="dashboard">
      <div className="container mx-auto px-4">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                "flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all border",
                activeTab === tab.id
                  ? "bg-charcoal-900 text-white border-charcoal-900 shadow-lg"
                  : "bg-white text-charcoal-600 border-charcoal-200 hover:bg-cream-100 hover:border-charcoal-300"
              )}
            >
              <tab.icon className={clsx("w-4 h-4", activeTab === tab.id ? "text-coral-400" : "text-charcoal-400")} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Header */}
        <div className="text-center mb-16 min-h-[100px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900">{content[activeTab].heading}</h2>
              <p className="text-charcoal-600 mt-2 max-w-2xl mx-auto">{content[activeTab].subhead}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dashboard Frame */}
        <div className="bg-white rounded-2xl shadow-xl border border-charcoal-200 overflow-hidden max-w-6xl mx-auto min-h-[600px] flex flex-col">
          {/* Top Bar */}
          <div className="bg-cream-50 p-4 border-b border-charcoal-200 flex justify-between items-center">
             <div className="flex gap-4 items-center">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-orange-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="h-6 w-px bg-charcoal-300 mx-2"></div>
                <div className="bg-white px-4 py-1 rounded border border-charcoal-300 text-sm font-semibold text-charcoal-700 shadow-sm">
                  {activeTab === 'competitor' ? 'Competitive Landscape' : activeTab === 'influencer' ? 'Influencer Vetting' : 'Campaign Tracker'}
                </div>
             </div>
             <div className="hidden md:flex items-center gap-2 text-charcoal-400 text-xs">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                Live Data updated: 2m ago
             </div>
          </div>

          <div className="flex-grow">
            <AnimatePresence mode="wait">
              {activeTab === 'competitor' && (
                <motion.div 
                  key="competitor"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="grid lg:grid-cols-3 h-full"
                >
                   {/* Stats Column */}
                   <div className="p-8 border-r border-charcoal-200">
                      <h4 className="font-bold text-charcoal-900 mb-6">Market Position</h4>
                      <div className="space-y-8">
                         <div>
                            <div className="flex justify-between text-sm mb-1">
                               <span className="text-charcoal-500">Video Volume</span>
                               <span className="text-red-500 font-semibold text-xs bg-red-50 px-2 py-0.5 rounded">-30% vs Leader</span>
                            </div>
                            <div className="flex items-end gap-2">
                               <span className="text-3xl font-bold text-charcoal-900">287</span>
                               <span className="text-sm text-charcoal-400 pb-1">posts/mo</span>
                            </div>
                            <div className="w-full bg-charcoal-100 h-2 rounded-full mt-3 overflow-hidden flex">
                               <div className="bg-coral-500 w-[41%]"></div>
                               <div className="bg-charcoal-300 w-[59%]"></div>
                            </div>
                         </div>

                         <div>
                            <div className="flex justify-between text-sm mb-1">
                               <span className="text-charcoal-500">Share of Voice</span>
                            </div>
                            <div className="flex items-end gap-2">
                               <span className="text-3xl font-bold text-charcoal-900">12.4%</span>
                               <span className="text-sm text-green-500 font-bold pb-1 flex items-center gap-1">
                                 <ArrowUpRight className="w-3 h-3" /> +1.2%
                               </span>
                            </div>
                         </div>

                         <div className="bg-cream-50 p-4 rounded-lg border border-charcoal-200">
                            <p className="text-xs font-bold text-charcoal-500 uppercase mb-3">Their Winning Strategy</p>
                            <ul className="text-sm space-y-3 text-charcoal-700">
                               <li className="flex items-start gap-2">
                                 <CheckCircle2 className="w-4 h-4 text-coral-500 mt-0.5" />
                                 <span>Paying mega-creators (56% of views)</span>
                               </li>
                               <li className="flex items-start gap-2">
                                 <CheckCircle2 className="w-4 h-4 text-coral-500 mt-0.5" />
                                 <span>"Dupes" comparison format</span>
                               </li>
                            </ul>
                         </div>
                      </div>
                   </div>

                   {/* Radar Chart */}
                   <div className="p-8 border-r border-charcoal-200 flex flex-col items-center justify-center bg-white">
                      <div className="w-full h-[350px]">
                         <ResponsiveContainer width="100%" height="100%">
                            <RadarChart outerRadius={110} data={competitorData}>
                              <PolarGrid stroke="#e2e8f0" />
                              <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }} />
                              <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                              <Radar name="Your Brand" dataKey="A" stroke="#ff6b5b" fill="#ff6b5b" fillOpacity={0.5} />
                              <Radar name="Competitor A" dataKey="B" stroke="#94a3b8" fill="#cbd5e1" fillOpacity={0.4} />
                              <Legend wrapperStyle={{ paddingTop: '20px' }} />
                              <Tooltip />
                            </RadarChart>
                         </ResponsiveContainer>
                      </div>
                   </div>

                   {/* Gaps Column */}
                   <div className="p-8 bg-cream-50/30">
                      <h4 className="font-bold text-charcoal-900 mb-6 flex items-center gap-2">
                        <Target className="w-5 h-5 text-coral-500" />
                        Gaps to Exploit
                      </h4>
                      <div className="space-y-4">
                         <div className="bg-white p-4 rounded-xl shadow-sm border border-coral-100 hover:border-coral-300 transition-colors group cursor-pointer">
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-[10px] font-bold bg-coral-50 text-coral-600 px-2 py-1 rounded">MESSAGING GAP</span>
                              <ArrowUpRight className="w-4 h-4 text-charcoal-300 group-hover:text-coral-500" />
                            </div>
                            <h5 className="font-bold text-charcoal-900">Sustainability Claims</h5>
                            <p className="text-sm text-charcoal-600 mt-1">Competitors ignore eco-claims. Only 12% mention it.</p>
                         </div>
                         <div className="bg-white p-4 rounded-xl shadow-sm border border-coral-100 hover:border-coral-300 transition-colors group cursor-pointer">
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-[10px] font-bold bg-orange-50 text-orange-600 px-2 py-1 rounded">AUDIENCE GAP</span>
                            </div>
                            <h5 className="font-bold text-charcoal-900">Male Audience</h5>
                            <p className="text-sm text-charcoal-600 mt-1">Competitors have 0 strategy here. $340K potential.</p>
                         </div>
                         <div className="bg-white p-4 rounded-xl shadow-sm border border-coral-100 hover:border-coral-300 transition-colors group cursor-pointer">
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-[10px] font-bold bg-charcoal-100 text-charcoal-600 px-2 py-1 rounded">CONTENT GAP</span>
                            </div>
                            <h5 className="font-bold text-charcoal-900">Tutorials vs Reviews</h5>
                            <p className="text-sm text-charcoal-600 mt-1">Market is flooded with reviews. Tutorials have 2x conversion.</p>
                         </div>
                      </div>
                   </div>
                </motion.div>
              )}

              {activeTab === 'influencer' && (
                <motion.div 
                  key="influencer"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="p-8 h-full"
                >
                  <div className="grid lg:grid-cols-3 gap-8 h-full">
                    {/* Filter Panel */}
                    <div className="hidden lg:block space-y-6 border-r border-charcoal-200 pr-8">
                      <h4 className="font-bold text-charcoal-900 mb-4">Discovery Filters</h4>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs font-semibold text-charcoal-500 uppercase">Category</label>
                          <select className="w-full mt-1 p-2 bg-white border border-charcoal-200 rounded text-sm text-charcoal-700 outline-none focus:ring-1 focus:ring-coral-500">
                            <option>Skincare & Beauty</option>
                            <option>Wellness</option>
                            <option>Tech</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-charcoal-500 uppercase">Follower Count</label>
                          <div className="mt-2 flex gap-2">
                            <span className="px-3 py-1 bg-coral-500 text-white text-xs rounded-full font-medium">10k-100k</span>
                            <span className="px-3 py-1 bg-white border border-charcoal-200 text-charcoal-600 text-xs rounded-full">100k-500k</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-charcoal-500 uppercase">Min Engagement</label>
                          <input type="range" className="w-full mt-2 accent-coral-500" />
                          <div className="flex justify-between text-xs text-charcoal-400">
                            <span>1%</span>
                            <span>15%</span>
                          </div>
                        </div>
                        
                        <div className="pt-4 border-t border-charcoal-100">
                           <div className="flex items-center gap-2 mb-2">
                             <ShieldCheck className="w-4 h-4 text-green-500" />
                             <span className="text-sm font-semibold text-charcoal-700">Safe Brand Vetting</span>
                           </div>
                           <p className="text-xs text-charcoal-500">Automatically hides influencers with &gt;15% fake followers or past controversies.</p>
                        </div>
                      </div>
                    </div>

                    {/* Main List */}
                    <div className="lg:col-span-2">
                      <div className="flex justify-between items-center mb-6">
                         <h4 className="font-bold text-charcoal-900">Top Matches (3 Found)</h4>
                         <button className="text-sm text-coral-600 font-semibold hover:text-coral-700">View All Matches →</button>
                      </div>

                      <div className="space-y-4">
                        {influencerData.map((inf, i) => (
                          <div key={i} className="bg-white border border-charcoal-200 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 hover:shadow-lg transition-shadow relative overflow-hidden group">
                             {/* Score Badge */}
                             <div className={clsx(
                               "absolute top-0 right-0 px-3 py-1 text-xs font-bold rounded-bl-xl",
                               inf.score > 80 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                             )}>
                               Match Score: {inf.score}%
                             </div>

                             <div className="w-16 h-16 rounded-full bg-charcoal-100 flex-shrink-0"></div>
                             
                             <div className="flex-grow text-center md:text-left">
                               <div className="flex items-center justify-center md:justify-start gap-2">
                                  <h5 className="font-bold text-lg text-charcoal-900">{inf.name}</h5>
                                  {inf.score > 80 && <CheckCircle2 className="w-4 h-4 text-blue-500 fill-blue-50" />}
                               </div>
                               <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2 text-sm">
                                  <div className="flex flex-col">
                                    <span className="text-charcoal-400 text-xs">Followers</span>
                                    <span className="font-semibold text-charcoal-700">{inf.followers}</span>
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-charcoal-400 text-xs">Engagement</span>
                                    <span className="font-semibold text-charcoal-700">{inf.eng}</span>
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-charcoal-400 text-xs">Trust Score</span>
                                    <span className={clsx("font-semibold", inf.trust > 80 ? "text-green-600" : "text-red-500")}>
                                      {inf.trust}%
                                    </span>
                                  </div>
                               </div>
                             </div>

                             <div className="flex-shrink-0 w-full md:w-auto">
                                <button className={clsx(
                                  "w-full px-6 py-2 rounded-lg text-sm font-medium transition-colors",
                                  inf.score > 50 ? "bg-coral-500 text-white hover:bg-coral-600" : "bg-charcoal-100 text-charcoal-400 cursor-not-allowed"
                                )}>
                                  {inf.score > 50 ? "View Analysis" : "Low Match"}
                                </button>
                             </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'campaign' && (
                <motion.div 
                  key="campaign"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="p-8 h-full flex flex-col"
                >
                   <div className="grid lg:grid-cols-4 gap-8 mb-8">
                      {[
                        { label: 'Total Reach', val: '2.4M', change: '+12%', neutral: false },
                        { label: 'Organic Uplift', val: '+215%', change: 'Halo Effect Active', neutral: false },
                        { label: 'Sentiment Shift', val: '84%', change: '+14pts', neutral: false },
                        { label: 'Est. ROAS', val: '4.2x', change: 'Above Benchmark', neutral: true },
                      ].map((stat, i) => (
                        <div key={i} className="bg-cream-50 rounded-xl p-4 border border-charcoal-100">
                           <p className="text-charcoal-500 text-xs uppercase font-bold">{stat.label}</p>
                           <p className="text-2xl font-bold text-charcoal-900 mt-1">{stat.val}</p>
                           <p className={clsx("text-xs font-semibold mt-1", stat.neutral ? "text-charcoal-500" : "text-green-600")}>{stat.change}</p>
                        </div>
                      ))}
                   </div>

                   <div className="flex-grow bg-white border border-charcoal-200 rounded-xl p-6 relative">
                      <div className="absolute top-6 left-6 z-10">
                        <h4 className="font-bold text-charcoal-900">The Halo Effect</h4>
                        <p className="text-xs text-charcoal-500">Paid spend drives organic conversation volume</p>
                      </div>
                      
                      <div className="w-full h-[300px] mt-8">
                         <ResponsiveContainer width="100%" height="100%">
                           <AreaChart data={campaignData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                             <defs>
                               <linearGradient id="colorOrganic" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="#ff8c42" stopOpacity={0.8}/>
                                 <stop offset="95%" stopColor="#ff8c42" stopOpacity={0}/>
                               </linearGradient>
                               <linearGradient id="colorPaid" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="#64748b" stopOpacity={0.3}/>
                                 <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
                               </linearGradient>
                             </defs>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                             <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                             <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                             <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                             <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ right: 0, top: 0 }} />
                             <Area type="monotone" name="Organic Mentions (Halo)" dataKey="organic" stroke="#ff8c42" strokeWidth={3} fillOpacity={1} fill="url(#colorOrganic)" />
                             <Area type="monotone" name="Paid Reach" dataKey="paid" stroke="#64748b" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPaid)" />
                           </AreaChart>
                         </ResponsiveContainer>
                      </div>

                      {/* Launch Annotation */}
                      <div className="absolute top-1/2 left-[40%] transform -translate-x-1/2 -translate-y-1/2 pointer-events-none hidden md:block">
                         <div className="bg-charcoal-900 text-white text-[10px] px-2 py-1 rounded shadow-lg flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            Campaign Launch
                         </div>
                         <div className="w-px h-24 bg-charcoal-900 mx-auto opacity-50"></div>
                      </div>
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
