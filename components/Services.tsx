import React from 'react';
import { MapPin, Camera, MessageSquare, Sparkles } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: 1,
    title: "Otimização de Google Maps",
    description: "Configuração técnica avançada do seu Perfil de Empresa (GMB). Estratégias de geolocalização e palavras-chave para dominar o 'Local Pack' nas buscas.",
    icon: <MapPin className="w-8 h-8 text-brand-neon" />
  },
  {
    id: 2,
    title: "Foto e Vídeo Profissional",
    description: "Imagens de alta qualidade e vídeos institucionais que transmitem credibilidade. O Google prioriza perfis com conteúdo visual autêntico e recente.",
    icon: <Camera className="w-8 h-8 text-brand-primary" />
  },
  {
    id: 3,
    title: "Gestão de Avaliações com IA",
    description: "Nunca deixe um cliente sem resposta. Utilizamos IA treinada para responder avaliações rapidamente, humanizada e com palavras-chave estratégicas.",
    icon: <MessageSquare className="w-8 h-8 text-purple-500" />
  },
  {
    id: 4,
    title: "Conteúdo e Posts via IA",
    description: "Manutenção do perfil ativo com postagens regulares (Google Posts) criadas por inteligência artificial generativa, focadas em conversão e novidades.",
    icon: <Sparkles className="w-8 h-8 text-yellow-400" />
  }
];

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-brand-dark relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Nossas Soluções de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-neon">Marketing Local</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Um ecossistema completo para colocar sua empresa em destaque.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-brand-primary/50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="w-16 h-16 bg-slate-900 rounded-xl flex items-center justify-center mb-6 border border-slate-700 group-hover:border-brand-primary/30 group-hover:bg-brand-primary/10 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;