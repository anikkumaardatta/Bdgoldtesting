'use client';

import React from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { appConfig } from '@/config/appConfig';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowRight, CornerDownRight, Microscope } from 'lucide-react';

export default function Hero() {
  const { language, t } = useLanguage();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-black">
      
      {/* Cinematic Dark Grid Overlay Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111111_1px,transparent_1px),linear-gradient(to_bottom,#111111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />

      {/* Luxury Golden Atmospheric Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-gold/15 blur-[120px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-96 h-96 rounded-full bg-gold-muted/10 blur-[140px] pointer-events-none animate-bounce duration-[15000ms]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content Column */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-gold/5 border border-gold/30 hover:border-gold/60 transition-all duration-300 rounded-full py-1.5 px-3.5 w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-gold uppercase">
                {t.hero.tagline}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.12]"
            >
              <span className="block">{language === 'bn' ? 'বিশ্বস্ত' : 'Trusted'}</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-white to-gold-hover block py-2 drop-shadow-sm font-black">
                {language === 'bn' ? 'স্বর্ণ পরীক্ষা ও হলমার্ক' : 'Testing & Hallmark'}
              </span>
              <span className="block text-2xl sm:text-4xl lg:text-5xl text-gray-300 font-serif font-medium tracking-tight">
                {language === 'bn' ? 'যাচাইকরণ কেন্দ্র' : 'Verification Center'}
              </span>
            </motion.h1>

            {/* Subtitle Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-sm sm:text-base text-gray-400 leading-relaxed font-sans max-w-xl"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* Interactive Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4"
            >
              {/* Secondary view key portal */}
              <a
                href="#services"
                className="flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-widest bg-white/5 hover:bg-white/10 text-white hover:text-gold border border-white/15 hover:border-gold/50 px-6 py-3.5 rounded transition-all duration-300 cursor-pointer"
              >
                <span>{t.hero.ctaServices}</span>
                <CornerDownRight className="w-4 h-4" />
              </a>

              {/* Primary high conversion pulse CTA */}
              <a
                href={appConfig.whatsappTemplate(language)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-gold to-gold-hover hover:from-gold-hover hover:to-gold text-black shadow-lg hover:shadow-gold/10 gold-glow px-6 py-3.5 rounded transition-all duration-300 hover:scale-[1.03] cursor-pointer"
              >
                <span>{t.hero.ctaContact}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Scientific Precision Quick Tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center space-x-6 pt-6 border-t border-white/5 text-xs text-gray-500 font-sans"
            >
              <div className="flex items-center">
                <ShieldCheck className="w-4 h-4 text-gold mr-1.5 shrink-0" />
                <span>Non-Destructive X-Ray</span>
              </div>
              <div className="flex items-center">
                <Microscope className="w-4 h-4 text-gold mr-1.5 shrink-0" />
                <span>German Technical Calibrations</span>
              </div>
            </motion.div>

          </div>

          {/* Hero Right Visual Column - The "Gold Purity Lab Visualization" Card */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, type: 'spring' }}
              className="relative w-full max-w-sm aspect-square bg-[#121212] rounded-xl border border-gold/30 gold-glow p-6 overflow-hidden flex flex-col justify-between"
            >
              {/* Visual gloss overlay simulating laboratory visor glass */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-gold/5 to-white/5 opacity-40 hover:opacity-10 pointer-events-none transition-all duration-500" />
              
              {/* Grid calibration crosses representing spectrum scans */}
              <div className="absolute top-4 right-4 text-[10px] font-mono text-gold-muted tracking-widest uppercase">
                XRF_SCANNER_v4.52
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-gold/20 rounded-full flex items-center justify-center pointer-events-none animate-pulse">
                <div className="w-16 h-16 border border-gold/40 border-dashed rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-gold rounded-full" />
                </div>
              </div>

              {/* Floating Tech details decoration */}
              <div className="flex items-center justify-between pointer-events-none">
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500 font-mono">SPECTRUM DETECTOR</span>
                  <span className="text-xs text-green-500 font-mono font-bold animate-pulse">● CALIBRATED ACTIVE</span>
                </div>
                <div className="w-10 h-10 rounded border border-white/10 flex items-center justify-center bg-black/40">
                  <span className="text-xs font-mono text-gold font-bold">Au</span>
                </div>
              </div>

              {/* Center Display Hologram mockup */}
              <div className="my-auto py-4 text-center pointer-events-none">
                <div className="text-[11px] font-mono text-gray-500 tracking-widest uppercase mb-1">REAL-TIME SPECTROMETRY PROFILE</div>
                <div className="text-5xl font-mono font-black text-gold tracking-tight bg-black/50 py-3 rounded-lg border border-white/5 scale-102">
                  Au <span className="text-white">99.99</span>%
                </div>
                <div className="text-[10px] text-gray-400 font-mono mt-2 tracking-wide">
                  24K PURE STACK • 0.00% COPPER LOSS
                </div>
              </div>

              {/* Metrics inside the card footer */}
              <div className="grid grid-cols-2 gap-2 border-t border-white/15 pt-4 text-left pointer-events-none">
                <div>
                  <div className="text-[8px] font-mono text-gray-500">SAMPLE WT (Sw)</div>
                  <div className="text-xs font-mono font-bold text-gray-200">11.6638 g</div>
                </div>
                <div>
                  <div className="text-[8px] font-mono text-gray-500">DENSITY (SpGr)</div>
                  <div className="text-xs font-mono font-bold text-gray-200">19.32 g/cm³</div>
                </div>
              </div>

            </motion.div>

          </div>

        </div>

        {/* Phase 5 Metrics Section beneath the Hero */}
        <div className="mt-20 border-t border-white/5 pt-10">
          <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto text-center">
            {t.hero.metrics.map((metric, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
                className="flex flex-col"
              >
                <span className="font-mono text-xl sm:text-4xl font-extrabold text-gold tracking-tight">
                  {metric.value}
                </span>
                <span className="text-[10px] sm:text-xs text-gray-500 uppercase font-bold tracking-wider pt-1">
                  {metric.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
}
