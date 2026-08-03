import React, { useState } from 'react';
import { CONTACT_DATA, TESTIMONIALS_DATA } from '../data';
import { ShieldCheck, Star, Zap, ChevronDown, Phone, MapPin, CheckCircle2, MessageSquare, Wrench, Shield, ExternalLink, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function TrustSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const steps = [
    {
      num: '01',
      title: 'Contato via WhatsApp',
      desc: 'Toque no botão e explique rapidamente o que você precisa ou qual é a sua emergência elétrica.',
      icon: <MessageSquare className="w-5 h-5 text-emerald-400" />
    },
    {
      num: '02',
      title: 'Diagnóstico & Orçamento',
      desc: 'Analisamos seu caso e enviamos uma estimativa transparente sem surpresas ou taxas escondidas.',
      icon: <Wrench className="w-5 h-5 text-red-500" />
    },
    {
      num: '03',
      title: 'Execução & Garantia',
      desc: 'Serviço executado por profissional credenciado com garantia formal por contrato e máxima segurança.',
      icon: <ShieldCheck className="w-5 h-5 text-amber-400" />
    }
  ];

  const faqs = [
    {
      question: 'Em quanto tempo o eletricista chega para um atendimento emergencial 24h?',
      answer: 'Para casos de emergência em Araraquara (como curtos-circuitos, fumaça no quadro elétrico ou falta total de luz), nosso tempo médio de deslocamento é de 20 a 45 minutos conforme a localização.'
    },
    {
      question: 'Como funciona o orçamento? Preciso pagar pela avaliação?',
      answer: 'O orçamento pode ser feito rapidamente via foto/vídeo no WhatsApp para serviços comuns. Para casos complexos ou presenciais, apresentamos o valor transparente do diagnóstico antes de iniciar qualquer trabalho. Você só autoriza o que concordar.'
    },
    {
      question: 'Os serviços elétricos prestados possuem garantia?',
      answer: 'Sim! Todos os nossos serviços residenciais, comerciais e industriais possuem garantia formalizada por contrato. Seguimos rigorosamente a norma técnica NBR 5410 da ABNT.'
    },
    {
      question: 'Vocês realizam instalação de carregador para carros elétricos (BYD, GWM, etc)?',
      answer: 'Sim. Somos especialistas em instalação homologada de Wallbox para BYD, GWM e multimarcas, incluindo a instalação obrigatória do Dispositivo DR Tipo A/B e DPS no quadro de proteção dedicado.'
    },
    {
      question: 'Quais as formas de pagamento aceitas?',
      answer: 'Aceitamos PIX, cartões de crédito e débito (com parcelamento em até 12x), boleto bancário para empresas e faturamento comercial mediante aprovação de cadastro.'
    },
    {
      question: 'Vocês emitem Laudo Técnico Elétrico e ART para condomínios e empresas?',
      answer: 'Sim! Emitimos Laudo Técnico Elétrico com Anotação de Responsabilidade Técnica (ART) junto ao CREA para adequações de padrão CPFL, vistorias de bombeiros (AVCB) e laudos de segurança.'
    }
  ];

  return (
    <section id="trust" className="py-20 md:py-28 bg-slate-950 relative overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-emerald-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        
        {/* ============================================================ */}
        {/* 1. QUEM SOMOS */}
        {/* ============================================================ */}
        <div id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-xs font-extrabold uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5" />
              Quem Somos
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              A Smart Soluções Elétricas é Referência em Segurança e Agilidade em Araraquara
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Liderada por <strong className="text-white font-semibold">Edinho Ferreira</strong>, eletricista credenciado com mais de 10 anos de experiência prática, a Smart nasceu para resolver problemas elétricos sem estresse, sem bagunça e com total transparência.
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Diferente de curiosos, aplicamos normas técnicas rígidas (NBR 5410) em cada projeto — desde a simples troca de uma tomada até instalações de alta complexidade como Wallbox BYD, energia solar e padrões trifásicos da CPFL.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-900">
              <div className="bg-slate-900/80 border border-slate-850 rounded-xl p-3.5 text-center">
                <span className="font-mono text-2xl font-black text-red-500 block">10+ Anos</span>
                <span className="text-[11px] text-slate-400 font-medium">De Experiência</span>
              </div>
              <div className="bg-slate-900/80 border border-slate-850 rounded-xl p-3.5 text-center">
                <span className="font-mono text-2xl font-black text-amber-400 block">330+</span>
                <span className="text-[11px] text-slate-400 font-medium">Avaliações 5 Estrelas</span>
              </div>
              <div className="bg-slate-900/80 border border-slate-850 rounded-xl p-3.5 text-center col-span-2 sm:col-span-1">
                <span className="font-mono text-2xl font-black text-emerald-400 block">100%</span>
                <span className="text-[11px] text-slate-400 font-medium">Garantia em Contrato</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop"
                alt="Eletricista profissional realizando manutenção de painel elétrico com equipamentos de proteção"
                className="w-full h-[400px] object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center shrink-0 text-emerald-400 font-black">
                  NBR
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Conformidade ABNT NBR 5410</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Sua instalação imune a curtos-circuitos, sobrecargas e riscos de incêndio.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. COMO FUNCIONA */}
        {/* ============================================================ */}
        <div className="pt-8 border-t border-slate-900 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-semibold text-red-500 uppercase tracking-widest">
              Passo a Passo Simples
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Como Funciona o Nosso Atendimento
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Sem burocracia. Do seu primeiro clique até o serviço resolvido com segurança.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((step, idx) => (
              <div key={idx} className="bg-slate-900/60 border border-slate-850 rounded-2xl p-7 relative space-y-4 hover:border-slate-750 transition-all group">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="font-mono font-black text-2xl text-slate-700 group-hover:text-red-500 transition-colors">
                    {step.num}
                  </span>
                </div>

                <h4 className="font-display font-bold text-lg text-white">
                  {step.title}
                </h4>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 3. AVALIAÇÕES DO GOOGLE */}
        {/* ============================================================ */}
        <div id="testimonials" className="pt-8 border-t border-slate-900 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              Google Maps 5.0 Estrelas
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              O Que Dizem Nossos Clientes em Araraquara
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Mais de 330 clientes satisfeitos deixaram depoimentos reais no Google. Confira alguns deles:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS_DATA.map((item) => (
              <div key={item.id} className="bg-slate-900/70 border border-slate-850 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-amber-500/30 transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">Verificado no Google</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed italic">
                    "{item.content}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-850 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 overflow-hidden shrink-0">
                    <img src={item.imageUrl} alt={item.author} className="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-white">{item.author}</h4>
                    <span className="text-[10px] text-red-500 font-medium block">{item.projectTag}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 4. FAQ (PERGUNTAS FREQUENTES) */}
        {/* ============================================================ */}
        <div id="faq" className="pt-8 border-t border-slate-900 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-semibold text-red-500 uppercase tracking-widest">
              Tire Suas Dúvidas
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Perguntas Frequentes
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Respostas diretas para as dúvidas mais comuns sobre nossos serviços elétricos.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-slate-900/80 border border-slate-850 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-red-600 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-white">
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-red-500' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-400 border-t border-slate-850/50 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 5. CTA FINAL DE ALTA CONVERSÃO */}
        {/* ============================================================ */}
        <div className="pt-8">
          <div className="bg-gradient-to-r from-red-950/80 via-slate-900 to-slate-950 border border-red-600/40 rounded-3xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden shadow-2xl">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />
            
            <div className="max-w-2xl mx-auto space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/40 text-red-400 text-xs font-extrabold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 fill-red-400 stroke-none" />
                Atendimento Rápido 24 Horas
              </span>

              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Precisa de um Eletricista de Confiança Agora Mesmo?
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Não ponha em risco a segurança da sua casa ou comércio. Fale diretamente com o eletricista responsável pelo WhatsApp e receba atendimento ágil.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href={CONTACT_DATA.whatsappUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-[0_4px_25px_rgba(16,185,129,0.4)] text-base cursor-pointer"
              >
                <Zap className="w-5 h-5 fill-white stroke-none" />
                Falar com Eletricista no WhatsApp
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href={CONTACT_DATA.phone}
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-4 rounded-xl border border-slate-800 transition-colors text-sm text-center"
              >
                Ligar: {CONTACT_DATA.phoneDisplay}
              </a>
            </div>

            <p className="text-[11px] text-slate-400 pt-2">
              📍 Atendimento prioritário em Araraquara, São Carlos, Américo Brasiliense, Matão e região.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
