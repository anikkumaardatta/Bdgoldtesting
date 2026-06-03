'use client';

import React from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { motion } from 'motion/react';
import { ShieldCheck, Eye, Compass, Award } from 'lucide-react';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-[#0A0A0A] border-t border-white/5 relative overflow-hidden">
      
      {/* Visual background details */}
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-gold/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Column */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-gold tracking-widest uppercase block mb-3">
            {t.about.tagline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.about.title}
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
        </div>

        {/* Top Overview: Interactive Text Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
          <div className="space-y-6">
            <h3 className="font-serif text-xl sm:text-2xl text-gray-200 font-bold border-l-4 border-gold pl-4">
              Scientific Precision vs. Destructive Assay
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed font-sans">
              {t.about.p1}
            </p>
            <p className="text-sm text-gray-400 leading-relaxed font-sans">
              {t.about.p2}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#121212] p-8 rounded-xl border border-white/5 shadow-xl">
            <div className="flex flex-col space-y-3">
              <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center border border-white/10">
                <Compass className="w-5 h-5 text-gold" />
              </div>
              <h4 className="font-serif text-md font-bold text-gold">{t.about.mission.title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{t.about.mission.desc}</p>
            </div>

            <div className="flex flex-col space-y-3">
              <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center border border-white/10">
                <Eye className="w-5 h-5 text-gold" />
              </div>
              <h4 className="font-serif text-md font-bold text-gold">{t.about.vision.title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{t.about.vision.desc}</p>
            </div>
          </div>
        </div>

        {/* Corporate Values */}
        <div className="pt-10 border-t border-white/5">
          <h3 className="text-center font-mono text-xs font-bold tracking-widest text-gray-500 uppercase mb-12">
            {t.about.values.title}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.about.values.items.map((val, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-[#1A1A1A] rounded-lg p-6 border border-white/5 hover:border-gold/20 transition-all duration-300 relative group"
              >
                {/* Visual vertical gold line accent */}
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center rounded-l" />
                
                <span className="text-xs font-mono font-bold text-gold/60 block mb-2">
                  VALUE_0{idx + 1}
                </span>
                <h4 className="font-serif text-base font-bold text-white mb-3">
                  {val.title}
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {val.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
}
