/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-red-600 selection:text-white">
      {/* 1. HEADER (Logo, simple menu, persistent WhatsApp CTA) */}
      <Header />

      <main className="flex-grow">
        {/* 2. HERO (5-second conviction, headline, benefits, CTAs, 5.0 Google proof) */}
        <Hero />

        {/* 3. SERVIÇOS + BENEFÍCIOS (Services grid + company differentiators inside single section) */}
        <Services />

        {/* 4. CONFIANÇA (Quem Somos + Como Funciona + Avaliações + FAQ + CTA integrated) */}
        <TrustSection />
      </main>

      {/* 5. FOOTER (Logo, Phone, WhatsApp, Email, City, Copyright - minimal) */}
      <Footer />

      {/* Persistent floating WhatsApp button */}
      <WhatsAppButton />
    </div>
  );
}
