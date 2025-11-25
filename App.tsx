import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Authority from './components/Authority';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsAppBtn from './components/WhatsAppBtn';
import SchemaMarkup from './components/SchemaMarkup';

const App: React.FC = () => {
  
  // Smooth scroll logic for anchor links
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.hash && anchor.hash.startsWith('#') && anchor.origin === window.location.origin) {
        e.preventDefault();
        const element = document.querySelector(anchor.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="min-h-screen bg-brand-dark relative overflow-x-hidden">
      <SchemaMarkup />
      <Header />
      
      <main>
        <Hero />
        <Authority />
        <Services />
        <FAQ />
        <ContactForm />
      </main>

      <Footer />
      <WhatsAppBtn />
    </div>
  );
};

export default App;