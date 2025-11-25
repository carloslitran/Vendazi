import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Serviços', href: '#servicos' },
    { name: 'Parceria HubLocal', href: '#autoridade' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header 
      className={`fixed w-full top-0 z-40 transition-all duration-300 border-b border-transparent ${
        isScrolled ? 'bg-brand-dark/95 backdrop-blur-sm border-white/10 shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-neon">
            VENDAZI
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-brand-neon transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contato" 
            className="px-5 py-2.5 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-accent rounded-full transition-all shadow-[0_0_15px_rgba(14,165,233,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)]"
          >
            Fale com um Especialista
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-slate-200 hover:text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-brand-dark border-b border-white/10 p-4 shadow-2xl flex flex-col gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-base font-medium text-slate-300 hover:text-brand-neon py-2 border-b border-white/5"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contato" 
            className="mt-2 w-full text-center px-5 py-3 text-sm font-bold text-white bg-brand-primary rounded-lg"
            onClick={() => setMobileMenuOpen(false)}
          >
            Fale com um Especialista
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;