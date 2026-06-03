'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Scale, Droplet, Gem, ShieldCheck, HelpCircle } from 'lucide-react';

const machineIconMap: Record<number, React.ComponentType<any>> = {
  0: Cpu,    // Spectrometer
  1: Scale,  // Precision Scale
  2: Droplet,// Hydrostatic Density
  3: Gem,    // Diamond Tester
};

export default function Machinery() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="machinery" className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
      
      {/* Background radial atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-gold tracking-widest uppercase block mb-3">
            {t.machinery.tagline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.machinery.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-3 font-sans max-w-xl mx-auto">
            {t.machinery.subtitle}
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
        </div>

        {/* Dynamic machinery showcase layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-6">
          
          {/* Machine List Selector Sidebar */}
          <div className="lg:col-span-4 flex flex-col space-y-3">
            {t.machinery.items.map((item, idx) => {
              const IconComponent = machineIconMap[idx] || Cpu;
              const isActive = activeTab === idx;

              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full flex items-center space-x-4 p-4 rounded-lg border text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#1A1A1A] border-gold/50 text-gold shadow-lg pl-6'
                      : 'bg-[#121212]/50 border-white/5 text-gray-400 hover:border-white/10 hover:text-gray-200'
                  }`}
                >
                  <div className={`w-10 h-10 rounded flex items-center justify-center border transition-colors duration-250 ${
                    isActive ? 'bg-gold/15 border-gold/40 text-gold' : 'bg-black/40 border-white/5 text-gray-400'
                  }`}>
                    <IconComponent className="w-5 h-5 animate-pulse" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-mono font-bold text-gray-500 uppercase">
                      SYSTEM_DEVICE_0{idx + 1}
                    </span>
                    <span className="font-serif text-xs sm:text-sm font-extrabold tracking-tight">
                      {item.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Machine Technical Specifications Card */}
          <div className="lg:col-span-8 bg-[#121212] rounded-xl border border-white/5 p-8 flex flex-col justify-between shadow-2xl relative min-h-[350px]">
            
            {/* Corner decoration tags */}
            <div className="absolute top-4 right-4 flex items-center space-x-2 text-[10px] font-mono text-gray-500">
              <span>MANUFACTURER ORIGIN:</span>
              <span className="text-gold font-bold px-2 py-0.5 rounded bg-gold/10 border border-gold/20">
                {t.machinery.items[activeTab].origin}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col space-y-6 pt-6"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-gold uppercase tracking-widest pl-3 border-l-2 border-gold">
                    {t.machinery.items[activeTab].type}
                  </span>
                  <h3 className="font-serif text-2xl font-black text-white mt-3">
                    {t.machinery.items[activeTab].name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans mt-4 max-w-xl">
                    {t.machinery.items[activeTab].desc}
                  </p>
                </div>

                {/* Technical constraints */}
                <div className="bg-black/40 p-5 rounded border border-white/5 flex flex-col space-y-2 mt-4">
                  <span className="text-[10px] font-mono font-bold text-gray-500 tracking-wider">
                    SPECIFICATIONS MODEL LOGS
                  </span>
                  <span className="text-xs font-sans text-gray-300">
                    {t.machinery.items[activeTab].spec}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Diagnostic target accuracy level banner */}
            <div className="border-t border-white/5 pt-6 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-500">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-gray-500">ACCURACY INDEX PRECISE</span>
                  <span className="text-xs font-bold text-gray-100 font-mono">
                    {t.machinery.items[activeTab].accuracy}
                  </span>
                </div>
              </div>
              <span className="text-[10px] text-gray-600 font-mono text-right hidden sm:inline">
                STATUS: ISO_9001_COMPLIANT
              </span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
