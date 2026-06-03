'use client';

import React from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { motion } from 'motion/react';
import { ShieldAlert, Cpu, FileCheck, Layers, Sparkles, Flame, Grid, Award, CornerDownRight } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<any>> = {
  ShieldAlert: ShieldAlert,
  Cpu: Cpu,
  FileCheck: FileCheck,
  Layers: Layers,
  Sparkles: Sparkles,
  Flame: Flame,
  Grid: Grid,
  Award: Award,
};

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 bg-[#0A0A0A] border-t border-white/5 relative overflow-hidden">
      
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-gold-muted/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-gold tracking-widest uppercase block mb-3">
            {t.services.tagline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.services.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-3 font-sans max-w-xl mx-auto">
            {t.services.subtitle}
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.services.items.map((srv, idx) => {
            const IconComponent = iconMap[srv.icon] || ShieldAlert;

            return (
              <motion.div
                key={srv.id}
                whileHover={{ y: -6, borderColor: 'rgba(212, 175, 55, 0.4)' }}
                className="bg-[#121212] rounded-lg p-6 border border-white/5 hover:border-gold/30 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Icon Shield Circle */}
                  <div className="w-11 h-11 rounded border border-white/10 flex items-center justify-center bg-black/40 text-gold mb-6 group-hover:bg-gold/10 group-hover:text-white transition-all duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <h3 className="font-serif text-base font-bold text-white mb-3 group-hover:text-gold transition-colors duration-200">
                    {srv.title}
                  </h3>
                  
                  <p className="text-xs text-gray-400 leading-relaxed font-sans mb-4">
                    {srv.desc}
                  </p>
                </div>

                {/* Analytical sub-details card footer */}
                <div className="border-t border-white/5 pt-4 mt-2">
                  <div className="flex items-start text-[11px] text-gray-500 font-sans leading-relaxed">
                    <CornerDownRight className="w-3.5 h-3.5 text-gold shrink-0 mr-1.5 mt-0.5" />
                    <span>{srv.details}</span>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Extra disclaimer block */}
        <div className="mt-16 bg-[#1A1A1A] rounded-xl border border-white/5 p-8 max-w-4xl mx-auto text-center relative overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-1 bg-gold" />
          <h4 className="font-serif text-lg font-bold text-white mb-2">
            Third-Party Verification Authority
          </h4>
          <p className="text-xs text-gray-400 font-sans max-w-2xl mx-auto leading-relaxed">
            All our analyses run on scientifically locked systems to guarantee absolute, non-corruptible certificates. Bangladesh Gold maintains zero retail interest, meaning our analysis reports are entirely independent, authoritative and valued under top-level bullion guidelines.
          </p>
        </div>

      </div>

    </section>
  );
}
