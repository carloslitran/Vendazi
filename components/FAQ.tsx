import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQItem } from '../types';

const faqData: FAQItem[] = [
  {
    id: 1,
    question: "Como melhorar minha nota no Google Maps rapidamente?",
    answer: "A melhor forma é incentivar avaliações autênticas de clientes satisfeitos e respondê-las rapidamente. A VENDAZI utiliza automação e estratégias de QR Code para aumentar o volume de reviews positivos e IA para responder instantaneamente."
  },
  {
    id: 2,
    question: "O que é a parceria HubLocal da VENDAZI?",
    answer: "Ser parceiro HubLocal significa que utilizamos a tecnologia líder de mercado para sincronizar os dados da sua empresa em mais de 50 mapas e listas digitais simultaneamente, garantindo consistência e autoridade máxima perante o Google."
  },
  {
    id: 3,
    question: "Por que investir em fotos profissionais para o Google Meu Negócio?",
    answer: "Perfis com fotos profissionais recebem 42% mais solicitações de rota e 35% mais cliques no site. A VENDAZI oferece produção audiovisual para garantir que a primeira impressão do seu cliente seja impecável."
  },
  {
    id: 4,
    question: "Como a IA ajuda no Marketing Local?",
    answer: "A IA nos permite analisar tendências de busca em tempo real, gerar respostas otimizadas para avaliações e criar posts (Google Posts) que engajam. Isso garante eficiência e uma presença digital sempre ativa, mesmo quando você está ocupado."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-slate-900/50 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Perguntas Frequentes</h2>
          <p className="text-slate-400">
            Respostas diretas otimizadas para buscas de voz e IA.
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div 
              key={item.id} 
              className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden transition-all duration-200"
            >
              <button
                className="w-full px-6 py-4 flex justify-between items-center text-left focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className={`font-semibold text-lg ${openIndex === index ? 'text-brand-neon' : 'text-slate-200'}`}>
                  {item.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="text-brand-neon" />
                ) : (
                  <ChevronDown className="text-slate-400" />
                )}
              </button>
              
              <div 
                className={`px-6 text-slate-400 leading-relaxed overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-48 py-4 border-t border-slate-700/50' : 'max-h-0'
                }`}
              >
                {item.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;