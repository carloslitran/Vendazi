import React from 'react';
import { Instagram, Facebook, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark border-t border-slate-800 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-neon inline-block">
              VENDAZI
            </h3>
            <p className="text-slate-400 max-w-sm mb-6">
              Agência especializada em Marketing Local e tecnologia. Ajudamos empresas físicas a dominarem o Google Maps através da parceria HubLocal e soluções de IA.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-primary hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-primary hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><a href="#servicos" className="text-slate-400 hover:text-brand-primary transition-colors">Serviços</a></li>
              <li><a href="#autoridade" className="text-slate-400 hover:text-brand-primary transition-colors">HubLocal Partner</a></li>
              <li><a href="#faq" className="text-slate-400 hover:text-brand-primary transition-colors">Perguntas Frequentes</a></li>
              <li><a href="#contato" className="text-slate-400 hover:text-brand-primary transition-colors">Consultoria</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin size={18} className="text-brand-primary mt-1 min-w-[18px]" />
                <span>Atendimento Nacional<br/>Foco em Resultados Locais</span>
              </li>
              <li className="text-slate-400">
                <a href="mailto:carloslitran@gmail.com" className="hover:text-white transition-colors">carloslitran@gmail.com</a>
              </li>
              <li className="text-slate-400">
                <a href="https://wa.me/5551984393588" className="hover:text-white transition-colors">+55 (51) 98439-3588</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {currentYear} VENDAZI. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="hover:text-slate-300 cursor-pointer">Termos de Uso</span>
            <span className="hover:text-slate-300 cursor-pointer">Privacidade</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;