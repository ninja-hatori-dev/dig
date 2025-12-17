import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal-900 text-charcoal-400 py-12 border-t border-charcoal-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white font-bold text-xl mb-4">DIG</h3>
            <p className="max-w-xs text-sm">See the 70% of social media your competitors are missing. Video-first intelligence for D2C brands.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-coral-400">Features</a></li>
              <li><a href="#" className="hover:text-coral-400">Pricing</a></li>
              <li><a href="#" className="hover:text-coral-400">Case Studies</a></li>
            </ul>
          </div>
          <div>
             <h4 className="text-white font-semibold mb-4">Contact</h4>
             <ul className="space-y-2 text-sm">
               <li>hello@agentic.it</li>
               <li>www.agentic.it</li>
             </ul>
          </div>
        </div>
        <div className="border-t border-charcoal-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© 2025 Agentic.it. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <a href="#" className="hover:text-white">Privacy</a>
             <a href="#" className="hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};