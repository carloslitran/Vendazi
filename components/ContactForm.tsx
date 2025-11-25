import React, { useState } from 'react';
import { Send, Phone, Mail } from 'lucide-react';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Construct mailto link
    const subject = `Contato Site VENDAZI: ${formData.company}`;
    const body = `Nome: ${formData.name}%0D%0AEmpresa: ${formData.company}%0D%0ATelefone: ${formData.phone}%0D%0AMensagem: ${formData.message}`;
    window.location.href = `mailto:carloslitran@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contato" className="py-24 bg-gradient-to-b from-brand-dark to-slate-900 relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 bg-slate-800/30 border border-slate-700 p-8 md:p-12 rounded-3xl backdrop-blur-sm">
          
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Vamos Alavancar seu Negócio?
              </h2>
              <p className="text-slate-400">
                Preencha o formulário e receba uma análise preliminar gratuita da sua presença digital.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-10 h-10 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary">
                  <Phone size={20} />
                </div>
                <span>+55 (51) 98439-3588</span>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-10 h-10 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary">
                  <Mail size={20} />
                </div>
                <span className="break-all">carloslitran@gmail.com</span>
              </div>
            </div>

            <div className="p-6 bg-brand-primary/10 border border-brand-primary/20 rounded-xl">
              <p className="text-sm text-brand-primary font-medium">
                "O Marketing Local é a fronteira mais lucrativa para negócios físicos hoje. Não deixe seu concorrente dominar seu território."
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-2/3">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-300">Nome Completo</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all placeholder-slate-600"
                    placeholder="Seu nome"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-medium text-slate-300">Nome da Empresa</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all placeholder-slate-600"
                    placeholder="Sua empresa"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-slate-300">Telefone / WhatsApp</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all placeholder-slate-600"
                  placeholder="(00) 00000-0000"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-300">Como podemos ajudar?</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all placeholder-slate-600 resize-none"
                  placeholder="Descreva brevemente sua necessidade..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-brand-primary to-blue-600 hover:from-blue-500 hover:to-brand-primary text-white font-bold rounded-lg transition-all shadow-lg flex items-center justify-center gap-2"
              >
                Solicitar Consultoria Gratuita
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;