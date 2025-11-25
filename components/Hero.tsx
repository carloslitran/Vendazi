import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-brand-accent/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6 animate-fade-in-up">
          <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs font-semibold text-brand-neon uppercase tracking-wide">
            Parceiro Certificado HubLocal
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 max-w-4xl leading-[1.1]">
          Domine o <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-neon to-brand-primary">Google Maps</span> e Venda Mais Localmente
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
          Transforme buscas em clientes reais. Unimos a tecnologia da <strong>HubLocal</strong> com estratégias avançadas de <strong>IA</strong> para colocar sua empresa no topo da sua região.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a 
            href="#contato" 
            className="w-full sm:w-auto px-8 py-4 bg-brand-primary hover:bg-brand-accent text-white font-bold rounded-lg transition-all transform hover:-translate-y-1 shadow-[0_10px_30px_-10px_rgba(14,165,233,0.5)] flex items-center justify-center gap-2"
          >
            Quero Ser Encontrado
            <ArrowRight size={20} />
          </a>
          <a 
            href="#servicos" 
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-slate-700 hover:border-brand-neon text-slate-300 hover:text-white font-medium rounded-lg transition-all"
          >
            Conhecer Soluções
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-white/5 w-full max-w-4xl flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Simulating Logos with text for simplicity since we don't have SVGs */}
             <div className="flex items-center gap-2 text-xl font-bold text-white"><MapPin className="text-brand-primary"/> Google Partner</div>
             <div className="flex items-center gap-2 text-xl font-bold text-white">HubLocal Certified</div>
             <div className="flex items-center gap-2 text-xl font-bold text-white">AI Powered</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;