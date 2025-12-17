import React, { useState, useEffect } from 'react';
import { DollarSign, Video, AlertOctagon, Calculator } from 'lucide-react';

export const ROICalculator: React.FC = () => {
  const [spend, setSpend] = useState(50000);
  const [influencers, setInfluencers] = useState(10);
  const [ugc, setUgc] = useState(200);

  const [results, setResults] = useState({
    missedVideos: 0,
    wastedSpend: 0,
    crisisRisk: 0,
    totalValue: 0
  });

  useEffect(() => {
    // Logic from prompt roughly interpreted
    const missed = Math.floor(ugc * 0.7); // 70% missed
    const wasted = Math.floor(spend * 0.18); // Assume 18% efficiency loss without intel
    const risk = Math.ceil(ugc * 0.02); // 2% risk rate
    const value = wasted + (risk * 5000) + (missed * 50); // Arbitrary value calc

    setResults({
      missedVideos: missed,
      wastedSpend: wasted,
      crisisRisk: risk,
      totalValue: value * 12 // Annualize
    });
  }, [spend, influencers, ugc]);

  return (
    <section className="py-24 bg-charcoal-900 text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Calculate Your Hidden Intelligence Gap</h2>
            <p className="text-charcoal-300 mb-8">See how much revenue you're leaving on the table by missing 70% of the conversation.</p>
            
            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium">Monthly Marketing Spend</label>
                  <span className="text-coral-400 font-bold">${spend.toLocaleString()}</span>
                </div>
                <input 
                  type="range" min="5000" max="500000" step="5000" 
                  value={spend} onChange={(e) => setSpend(Number(e.target.value))}
                  className="w-full h-2 bg-charcoal-700 rounded-lg appearance-none cursor-pointer accent-coral-500"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium">Influencer Partnerships / Month</label>
                  <span className="text-coral-400 font-bold">{influencers}</span>
                </div>
                <input 
                  type="range" min="0" max="100" step="1" 
                  value={influencers} onChange={(e) => setInfluencers(Number(e.target.value))}
                  className="w-full h-2 bg-charcoal-700 rounded-lg appearance-none cursor-pointer accent-coral-500"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium">Estimated UGC Mentions / Month</label>
                  <span className="text-coral-400 font-bold">{ugc}</span>
                </div>
                <input 
                  type="range" min="0" max="2000" step="50" 
                  value={ugc} onChange={(e) => setUgc(Number(e.target.value))}
                  className="w-full h-2 bg-charcoal-700 rounded-lg appearance-none cursor-pointer accent-coral-500"
                />
              </div>
            </div>
          </div>

          <div className="bg-charcoal-800 rounded-2xl p-8 border border-charcoal-700 shadow-2xl">
             <div className="grid gap-6">
                <div className="bg-charcoal-900/50 p-6 rounded-xl border border-charcoal-700 flex items-start gap-4">
                   <div className="p-3 bg-coral-500/10 text-coral-500 rounded-lg">
                     <Video className="w-6 h-6" />
                   </div>
                   <div>
                     <p className="text-charcoal-400 text-sm">Video Content You're Missing</p>
                     <p className="text-2xl font-bold text-white">{results.missedVideos.toLocaleString()} videos/mo</p>
                     <p className="text-xs text-charcoal-500 mt-1">Invisible to your current tools</p>
                   </div>
                </div>

                <div className="bg-charcoal-900/50 p-6 rounded-xl border border-charcoal-700 flex items-start gap-4">
                   <div className="p-3 bg-red-500/10 text-red-500 rounded-lg">
                     <DollarSign className="w-6 h-6" />
                   </div>
                   <div>
                     <p className="text-charcoal-400 text-sm">Likely Wasted Spend</p>
                     <p className="text-2xl font-bold text-white">${results.wastedSpend.toLocaleString()}/mo</p>
                     <p className="text-xs text-charcoal-500 mt-1">On inefficient partnerships</p>
                   </div>
                </div>

                <div className="bg-charcoal-900/50 p-6 rounded-xl border border-charcoal-700 flex items-start gap-4">
                   <div className="p-3 bg-orange-500/10 text-orange-500 rounded-lg">
                     <AlertOctagon className="w-6 h-6" />
                   </div>
                   <div>
                     <p className="text-charcoal-400 text-sm">Crisis Risk Exposure</p>
                     <p className="text-2xl font-bold text-white">{results.crisisRisk} viral incidents/mo</p>
                     <p className="text-xs text-charcoal-500 mt-1">Going undetected initially</p>
                   </div>
                </div>

                <div className="mt-4 pt-6 border-t border-charcoal-700">
                   <p className="text-center text-charcoal-400 mb-2">Your Potential Annual Value Retrieval</p>
                   <p className="text-center text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-coral-400 to-orange-400">
                     ${results.totalValue.toLocaleString()}
                   </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};