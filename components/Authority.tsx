import React from 'react';
import { CheckCircle } from 'lucide-react';

const Authority: React.FC = () => {
  return (
    <section id="autoridade" className="py-20 bg-slate-900 border-y border-white/5 relative overflow-hidden">
      {/* Abstract Tech Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-brand-primary to-brand-accent rounded-xl blur-lg opacity-30 animate-pulse"></div>
              <div className="relative bg-slate-800 border border-slate-700 rounded-xl p-8 shadow-2xl">
                 <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                   <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                     {/* Placeholder for HubLocal Logo */}
                     <span className="text-brand-dark font-black text-xl">HL</span>
                   </div>
                   Parceria Oficial HubLocal
                 </h3>
                 <p className="text-slate-300 mb-6">
                   Como parceiros certificados, temos acesso privilegiado a ferramentas que centralizam a gestão da sua presença digital em +50 listas e mapas (Google, Waze, Apple Maps, Uber, Facebook e mais).
                 </p>
                 <div className="space-y-3">
                    {['Presença em +50 plataformas', 'Correção automática de dados', 'Proteção contra duplicatas', 'Relatórios unificados'].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-slate-200">
                        <CheckCircle size={18} className="text-brand-neon" />
                        <span>{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              A Tecnologia por trás do <br/>
              <span className="text-brand-primary">Sucesso Local</span>
            </h2>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              Não se trata apenas de "ter um site". É sobre ser a resposta certa quando seu cliente procura pelo que você vende.
            </p>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              A VENDAZI combina a infraestrutura robusta da HubLocal com nossa expertise em <strong>SEO Semântico</strong> e <strong>Inteligência Artificial</strong>. Garantimos que os algoritmos do Google entendam quem você é, onde você está e o que você oferece.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-4 border-brand-primary pl-4">
                <p className="text-3xl font-bold text-white">300%</p>
                <p className="text-sm text-slate-500 uppercase tracking-wider">Mais Visibilidade</p>
              </div>
              <div className="border-l-4 border-brand-neon pl-4">
                <p className="text-3xl font-bold text-white">5x</p>
                <p className="text-sm text-slate-500 uppercase tracking-wider">Mais Ligações</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Authority;