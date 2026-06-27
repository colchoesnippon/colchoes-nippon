import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import Testimonials from './components/Testimonials';
import TechScroll from './components/TechScroll';
import ComparisonTable from './components/ComparisonTable';
import Quiz from './components/Quiz';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import PremiumPage from './components/PremiumPage';
import PlusPage from './components/PlusPage';
import AmericanPage from './components/AmericanPage';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'premium' | 'plus' | 'american'>('home');

  // Reset scroll when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const navigateTo = (view: 'home' | 'premium' | 'plus' | 'american') => {
    setCurrentView(view);
  };

  return (
    <div className="bg-black min-h-screen text-white selection:bg-blue-500/30 selection:text-white">
      <Navbar currentView={currentView} onNavigate={navigateTo} />
      
      {currentView === 'home' ? (
        <main>
          <Hero />
          <ProductShowcase onNavigate={navigateTo} />
          <Testimonials />
          <TechScroll />
          <ComparisonTable />
          <Quiz />
          <FAQ />
        </main>
      ) : currentView === 'premium' ? (
        <PremiumPage />
      ) : currentView === 'plus' ? (
        <PlusPage />
      ) : (
        <AmericanPage />
      )}
      
      <Footer />
      <Analytics />
    </div>
  );
};

export default App;