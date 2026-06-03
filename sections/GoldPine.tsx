'use client';

import React from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { CheckCircle2, AlertTriangle, Hammer, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export default function GoldPine() {
  const { t } = useLanguage();

  return (
    <section id="availability" className="py-24 bg-[#0A0A0A] border-t border-white/5 relative overflow-hidden">
      
      {/* Abstract luxury ambient filters */}
      <div className="absolute top-1/4 right-5 w-80 h-80 rounded-full bg-gold/5 blur-[100px] pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-gold tracking-widest uppercase block mb-3">
            {t.availability.tagline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.availability.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-3 font-sans max-w-xl mx-auto">
            {t.availability.subtitle}
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
        </div>

        {/* Karat Specification Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {t.availability.items.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-[#121212] rounded-xl border border-white/5 p-8 flex flex-col justify-between hover:border-gold/30 transition-all duration-300 relative shadow-xl"
            >
              {/* Luxury top line highlighting pure gold karat level */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold to-gold-hover" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white tracking-wide">
                    {item.karat}
                  </h3>
                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-gold/10 text-gold border border-gold/20 text-xs font-mono font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold" />
                    <span>{item.status}</span>
                  </div>
                </div>

                <div className="text-3xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-gold via-white to-gold-hover pb-2">
                  {item.purity}
                </div>

                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans pt-1">
                  {item.desc}
                </p>
              </div>

              {/* Specifications indicators footer inside card */}
              <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between text-[11px] font-mono text-gray-500">
                <span>INDEX_CODE: PINE_{item.karat.split(' ')[0]}K</span>
                <span className="text-gold uppercase tracking-wider">XRF CERTIFIED STACK</span>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Essential Anti-Jewelry / Corporate Warning Badge */}
        <div className="mt-14 max-w-3xl mx-auto bg-gold/5 border border-gold/20 rounded-lg p-6 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="w-10 h-10 rounded bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
            <ShieldAlert className="w-5 h-5 animate-bounce" />
          </div>
          <div className="flex-1 text-left">
            <span className="text-[10px] sm:text-xs font-mono font-bold text-gold uppercase tracking-widest block mb-1">
              IMPORTANT CORPORATE NOTICE
            </span>
            <p className="text-xs text-gray-400 font-sans leading-relaxed">
              {t.availability.note}
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}
