import React from 'react';
import { Phone, Mail, MapPin, ArrowUp, Zap } from 'lucide-react';
import { CONTACT_DATA } from '../data';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-900">
          
          {/* Logo */}
          <div className="space-y-2">
            <a href="#hero" className="inline-block" aria-label="Voltar para o topo">
              <Logo height={34} />
            </a>
            <p className="text-[11px] text-slate-400 max-w-xs">
              Soluções elétricas com segurança, conformidade técnica e atendimento 24h.
            </p>
          </div>

          {/* Contact Details Grid */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-xs text-slate-300">
            {/* Telefone & WhatsApp */}
            <a
              href={CONTACT_DATA.phone}
              className="flex items-center gap-2 hover:text-red-500 transition-colors"
            >
              <Phone className="w-4 h-4 text-red-500 shrink-0" />
              <span>
                <strong className="block text-white font-mono">{CONTACT_DATA.phoneDisplay}</strong>
                <span className="text-[10px] text-slate-400">Telefone & WhatsApp</span>
              </span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              className="flex items-center gap-2 hover:text-red-500 transition-colors"
            >
              <Mail className="w-4 h-4 text-red-500 shrink-0" />
              <span>
                <strong className="block text-white break-all">{CONTACT_DATA.email}</strong>
                <span className="text-[10px] text-slate-400">E-mail Comercial</span>
              </span>
            </a>

            {/* Cidade */}
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-500 shrink-0" />
              <span>
                <strong className="block text-white">Araraquara - SP</strong>
                <span className="text-[10px] text-slate-400">Atendimento e Região</span>
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Row */}
        <div className="flex items-center justify-between gap-4 text-slate-400 text-[11px]">
          <p>
            &copy; {currentYear} Smart Soluções Elétricas. Todos os direitos reservados.
          </p>

          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-red-500 hover:border-red-600/40 flex items-center justify-center transition-colors focus:outline-none focus:ring-1 focus:ring-red-600 cursor-pointer"
            title="Voltar ao início"
            aria-label="Voltar para o topo"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
