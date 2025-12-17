import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { IntelligenceLayer } from './components/IntelligenceLayer';
import { CrisisAlerts } from './components/CrisisAlerts';
import { DashboardPreview } from './components/DashboardPreview';
import { Pricing } from './components/Pricing';
import { ROICalculator } from './components/ROICalculator';
import { Footer } from './components/Footer';
import { Button } from './components/Button';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-charcoal-900 bg-cream-50">
      {/* Sticky Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-charcoal-900' : 'text-charcoal-900'}`}>
            DIG
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            {['Features', 'Intelligence', 'Pricing', 'Case Studies'].map((item) => {
              const sectionId = item.toLowerCase().replace(' ', '-');
              return (
                <button 
                  key={item} 
                  onClick={() => scrollToSection(sectionId)}
                  className={`text-sm font-medium transition-colors bg-transparent border-none cursor-pointer ${
                    isScrolled ? 'text-charcoal-600 hover:text-coral-600' : 'text-charcoal-600 hover:text-coral-600'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:block">
             <Button 
               variant={isScrolled ? 'primary' : 'primary'} 
               size="sm"
               onClick={() => scrollToSection('features')}
             >
               Get Free Audit
             </Button>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? 'text-charcoal-900' : 'text-charcoal-900'} />
            ) : (
              <Menu className={isScrolled ? 'text-charcoal-900' : 'text-charcoal-900'} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-charcoal-200 p-4 md:hidden flex flex-col gap-4 shadow-xl">
            {['Features', 'Intelligence', 'Pricing', 'Case Studies'].map((item) => {
              const sectionId = item.toLowerCase().replace(' ', '-');
              return (
                <button 
                  key={item} 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    scrollToSection(sectionId);
                  }}
                  className="text-charcoal-600 font-medium py-2 text-left bg-transparent border-none"
                >
                  {item}
                </button>
              );
            })}
            <Button 
              className="w-full"
              onClick={() => {
                setIsMobileMenuOpen(false);
                scrollToSection('features');
              }}
            >
              Get Free Audit
            </Button>
          </div>
        )}
      </header>

      <main className="flex-grow">
        <Hero />
        <ProblemSection />
        <IntelligenceLayer />
        <CrisisAlerts />
        <DashboardPreview />
        <ROICalculator />
        <Pricing />
        
        {/* Social Proof / Case Study Snippet */}
        <section id="case-studies" className="py-24 bg-white scroll-mt-24">
          <div className="container mx-auto px-4 text-center">
            <img src="https://picsum.photos/100/40" alt="Dr Squatch" className="h-12 mx-auto mb-6 grayscale opacity-50" />
            <blockquote className="text-2xl md:text-3xl font-medium text-charcoal-900 max-w-4xl mx-auto mb-8 leading-relaxed">
              "DIG showed us that 56% of our views came from paid mega-partnerships that weren't converting. We reallocated to micro-influencers and ROI went from 2.1x to 7.3x."
            </blockquote>
            <cite className="not-italic text-charcoal-500 font-medium">
              — Amanda Lee, Director of Marketing, PureForm Supplements ($15M ARR)
            </cite>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 bg-coral-500 text-white text-center">
          <div className="container mx-auto px-4">
             <h2 className="text-3xl md:text-4xl font-bold mb-6">Stop Missing 70% of The Conversation</h2>
             <p className="text-coral-100 text-lg mb-10 max-w-2xl mx-auto">See what your customers are really saying about your products in video—before your competitors do.</p>
             <Button 
               size="xl" 
               variant="secondary" 
               className="shadow-2xl shadow-coral-900/20 text-coral-600"
               onClick={() => scrollToSection('features')}
             >
               Get Your Free Video Audit
             </Button>
             <p className="mt-6 text-sm text-coral-100">No credit card required • 30-minute discovery included</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;