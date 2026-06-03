'use client';

import React from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { ClipboardList, ZoomIn, Scan, BarChart3, FileCheck, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

const processIcons: Record<number, React.ComponentType<any>> = {
  0: ClipboardList,
  1: ZoomIn,
  2: Scan,
  3: BarChart3,
  4: FileCheck,
};

export default function Process() {
  const { t } = useLanguage();

  return (
    <section id="process" className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
      
      {/* Background visual graphics */}
      <div className="absolute inset-0 bg-[#070707]/30 bg-[linear-gradient(to_right,#0f0f0f_1px,transparent_1px)] bg-[size:5rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-gold tracking-widest uppercase block mb-3">
            {t.process.tagline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.process.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-3 font-sans max-w-xl mx-auto">
            {t.process.subtitle}
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
        </div>

        {/* Dynamic Timeline Cards */}
        <div className="relative max-w-5xl mx-auto font-sans pl-4 sm:pl-0">
          
          {/* Vertical line connecting steps */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-gold/50 via-white/10 to-transparent pointer-events-none hidden sm:block" />

          {/* Steps list mapping */}
          <div className="space-y-12">
            {t.process.steps.map((step, idx) => {
              const IconComponent = processIcons[idx] || ClipboardList;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`flex flex-col sm:flex-row items-stretch sm:items-center relative ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Step Connector Anchor Bubble (desktop only) */}
                  <div className="absolute left-0 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#121212] border border-gold flex items-center justify-center z-10 hidden sm:flex">
                    <span className="text-[10px] font-mono font-black text-gold">
                      {step.step}
                    </span>
                  </div>

                  {/* Left Column Spacer (desktop only) */}
                  <div className="w-full sm:w-1/2 pr-0 sm:pr-12 sm:pl-0 text-left sm:text-right hidden sm:block">
                    {isEven && (
                      <div className="flex flex-col space-y-2">
                        <span className="text-5xl font-mono font-black text-white/5 uppercase">
                          PHASE_0{idx + 1}
                        </span>
                        <span className="text-[11px] font-mono text-gold uppercase tracking-widest pl-3 border-l-2 border-gold self-end">
                          ISO LAB WORKFLOW
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Visual main content card (Right Column) */}
                  <div className="w-full sm:w-1/2 pl-0 sm:pl-12">
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      className="bg-[#121212] border border-white/5 hover:border-gold/30 p-6 sm:p-8 rounded-xl relative shadow-xl text-left"
                    >
                      {/* Step index overlay */}
                      <span className="absolute top-4 right-4 text-xs font-mono font-bold text-gold/40">
                        {step.step} / 05
                      </span>

                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-10 h-10 rounded bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h3 className="font-serif text-base sm:text-lg font-bold text-white tracking-wide">
                          {step.title}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
                        {step.desc}
                      </p>
                    </motion.div>
                  </div>

                  {/* Right Column Spacer (desktop only) */}
                  <div className="w-full sm:w-1/2 pl-0 sm:pl-12 text-left hidden sm:block">
                    {!isEven && (
                      <div className="flex flex-col space-y-2">
                        <span className="text-5xl font-mono font-black text-white/5 uppercase">
                          PHASE_0{idx + 1}
                        </span>
                        <span className="text-[11px] font-mono text-gold uppercase tracking-widest pl-3 border-l-2 border-gold self-start">
                          ISO LAB WORKFLOW
                        </span>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>

    </section>
  );
}
