import React from 'react';
import { Check } from 'lucide-react';
import { Button } from './Button';

export const Pricing: React.FC = () => {
  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  const tiers = [
    {
      name: "Video Clarity",
      price: "$999",
      desc: "Best for Growing Brands ($5-12M ARR)",
      features: [
        "2,500+ videos analyzed monthly",
        "Daily Crisis Prevention Alerts",
        "Weekly Brand Performance Report",
        "Top 3 Competitor Tracking",
        "Slack/Email/SMS alerts"
      ]
    },
    {
      name: "Video Mastery",
      price: "$1,299",
      desc: "Most Popular ($12-20M ARR)",
      highlight: true,
      features: [
        "Everything in Clarity, plus:",
        "3,500+ videos analyzed monthly",
        "Advanced Narrative Analysis",
        "Top 5 Competitor Tracking",
        "Creator ROI Analysis",
        "Bi-weekly Strategy Sessions"
      ]
    },
    {
      name: "Video Domination",
      price: "$1,499",
      desc: "Enterprise Intelligence ($20M+ ARR)",
      features: [
        "Everything in Mastery, plus:",
        "5,000+ videos analyzed monthly",
        "Category Trend Forecasting",
        "Dedicated Senior Analyst",
        "Crisis Simulation Planning",
        "Board-ready reports"
      ]
    }
  ];

  return (
    <section className="py-24 bg-cream-50 scroll-mt-24" id="pricing">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900">Intelligence That Pays For Itself</h2>
          <p className="text-charcoal-600 mt-2">30-Day 5x ROI Guarantee included in all plans.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, i) => (
            <div 
              key={i} 
              className={`relative bg-white rounded-2xl p-8 border ${tier.highlight ? 'border-coral-400 shadow-xl scale-105 z-10' : 'border-charcoal-200 shadow-sm'} flex flex-col`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-coral-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-charcoal-900">{tier.name}</h3>
                <p className="text-sm text-charcoal-500 mt-1">{tier.desc}</p>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-bold text-charcoal-900">{tier.price}</span>
                <span className="text-charcoal-500">/month</span>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                {tier.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-coral-500 flex-shrink-0" />
                    <span className="text-sm text-charcoal-700">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant={tier.highlight ? 'primary' : 'secondary'} 
                className="w-full"
                onClick={scrollToFeatures}
              >
                Start Free Video Audit
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white border border-charcoal-200 rounded-xl p-8 max-w-3xl mx-auto text-center shadow-sm">
           <h4 className="font-bold text-charcoal-900 text-lg mb-2">🛡️ 5x ROI Guarantee</h4>
           <p className="text-charcoal-600">If we don't find 5x your annual investment in wasted spend, crisis prevention, or new revenue opportunities within the first 30 days, we'll refund you in full. No questions asked.</p>
        </div>
      </div>
    </section>
  );
};