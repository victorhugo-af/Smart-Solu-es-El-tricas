/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SERVICES_DATA, CONTACT_DATA, BRAND_VALUES } from '../data';
import { Check, ArrowRight, Home, Briefcase, AlertTriangle, ShieldCheck, Zap, Award, Shield, DollarSign, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type CategoryType = 'todos' | 'residencial' | 'comercial' | 'emergência';

// Service image mapping for maximum visual appeal (with verified Unsplash URLs)
const SERVICE_IMAGES: Record<string, string> = {
  'emergencial-24h': 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop',
  'wallbox-byd': 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop',
  'fotovoltaico': 'https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=800&auto=format&fit=crop',
  'padrao-cpfl': 'https://images.unsplash.com/photo-1544724793-b99322b463ef?q=80&w=800&auto=format&fit=crop',
  'manutencao-preventiva': 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop',
  'eletrica-comercial': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop'
};

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('todos');

  const categories = [
    { id: 'todos', name: 'Todos Serviços', icon: null },
    { id: 'emergência', name: 'Emergência 24h', icon: <AlertTriangle className="w-4 h-4 text-red-500" /> },
    { id: 'residencial', name: 'Residencial', icon: <Home className="w-4 h-4" /> },
    { id: 'comercial', name: 'Comercial & Empresa', icon: <Briefcase className="w-4 h-4" /> },
  ];

  const filteredServices = SERVICES_DATA.filter((service) => {
    if (activeCategory === 'todos') return true;
    return service.category === activeCategory;
  });

  const getWhatsAppServiceLink = (serviceTitle: string) => {
    const baseUrl = CONTACT_DATA.whatsappUrl;
    const cleanTitle = encodeURIComponent(serviceTitle);
    return `${baseUrl}&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20o%20servi%C3%A7o%3A%20${cleanTitle}`;
  };

  const benefitsList = [
    {
      icon: <DollarSign className="w-6 h-6 text-emerald-400" />,
      title: 'Orçamento Transparente',
      description: 'Você sabe exatamente o valor antes do início dos trabalhos. Sem taxas ocultas nem surpresas ao final.'
    },
    {
      icon: <Clock className="w-6 h-6 text-red-500" />,
      title: 'Atendimento Emergencial 24h',
      description: 'Chegada rápida em Araraquara e região para resolver curtos-circuitos, quedas de disjuntor e emergências.'
    },
    {
      icon: <Shield className="w-6 h-6 text-blue-400" />,
      title: 'Normas NBR 5410 & ART',
      description: 'Serviços executados rigorosamente dentro das normas brasileiras com emissão de laudo e responsabilidade técnica.'
    },
    {
      icon: <Award className="w-6 h-6 text-amber-400" />,
      title: 'Garantia Formal em Contrato',
      description: 'Todos os nossos serviços contam com garantia formal por escrito para sua total tranquilidade e segurança.'
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-900 relative overflow-hidden">
      {/* Top separating line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 md:mb-16">
          <h2 className="font-sans font-semibold text-xs text-red-500 uppercase tracking-widest leading-none">
            Nossos Serviços Elétricos
          </h2>
          <p className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Soluções Especializadas com Garantia e Segurança
          </p>
          <p className="text-sm sm:text-base text-slate-400">
            Atendimento imediato para emergências e projetos elétricos completos para sua residência, comércio ou condomínio em Araraquara.
          </p>
          <div className="h-1.5 w-20 bg-red-600 mx-auto rounded-full mt-4" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist" aria-label="Filtrar serviços por categoria">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as CategoryType)}
              role="tab"
              aria-selected={activeCategory === cat.id}
              aria-controls="services-grid"
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-600 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-red-600 text-white shadow-[0_4px_12px_rgba(220,38,38,0.35)]'
                  : 'bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <motion.div
          id="services-grid"
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const imgUrl = SERVICE_IMAGES[service.id] || SERVICE_IMAGES['emergencial-24h'];
              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`bg-slate-950 border rounded-2xl overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:border-red-600/40 ${
                    service.category === 'emergência'
                      ? 'border-red-600/50 shadow-[0_4px_20px_rgba(220,38,38,0.15)]'
                      : 'border-slate-850'
                  }`}
                >
                  {/* Service Card Image Header */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <img
                      src={imgUrl}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        // Fallback to high reliability backup electrician image if network blocks primary
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    
                    <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md border border-slate-800 text-red-500 text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider">
                      {service.category === 'emergência' ? 'Plantão 24h' : service.category}
                    </span>

                    {service.category === 'emergência' && (
                      <span className="absolute top-3 right-3 bg-red-600 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider animate-pulse">
                        Urgente
                      </span>
                    )}
                  </div>

                  {/* Service Details */}
                  <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <h3 className="font-display font-extrabold text-lg sm:text-xl text-white group-hover:text-red-500 transition-colors leading-snug">
                        {service.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {service.description}
                      </p>

                      <hr className="border-slate-900 my-3" />

                      <ul className="space-y-2">
                        {service.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                            <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Service CTA */}
                    <div className="pt-4 border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase text-slate-500 font-bold block">
                          Preço Médio
                        </span>
                        <span className="font-mono text-sm font-bold text-white">
                          {service.price}
                        </span>
                      </div>

                      <a
                        href={getWhatsAppServiceLink(service.title)}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-600/20"
                      >
                        <Zap className="w-3.5 h-3.5 fill-white stroke-none" />
                        Orçamento no WhatsApp
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Company Differentiators & Benefits (Integrated at the bottom of Services section) */}
        <div className="mt-20 pt-16 border-t border-slate-850">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-semibold text-red-500 uppercase tracking-widest">
              Por Que Escolher a Smart?
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Diferenciais que Garantem Sua Tranquilidade
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Qualidade de agência com atendimento humano, direto e transparente em Araraquara.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefitsList.map((item, idx) => (
              <div key={idx} className="bg-slate-950 border border-slate-850 rounded-2xl p-6 space-y-3 hover:border-slate-750 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                  {item.icon}
                </div>
                <h4 className="font-display font-bold text-base text-white">{item.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
