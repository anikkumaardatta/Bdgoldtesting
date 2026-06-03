'use client';

import React from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { AlertCircle, FileSpreadsheet, ShieldCheck, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function NoticeBoard() {
  const { t } = useLanguage();

  return (
    <section id="notices" className="py-20 bg-[#0A0A0A] border-t border-white/5 relative overflow-hidden">
      
      {/* Absolute graphic guidelines */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Module Header */}
        <div className="bg-[#121212] rounded-xl border border-red-500/10 p-8 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-red-500 via-gold to-yellow-500" />

          <div className="flex items-center space-x-3 mb-8">
            <AlertCircle className="w-6 h-6 text-red-500 animate-pulse" />
            <h2 className="font-serif text-lg sm:text-xl font-bold text-white tracking-widest uppercase">
              {t.notices.title}
            </h2>
          </div>

          {/* Cards collection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {t.notices.items.map((notice, idx) => {
              // Custom visual colors mapped directly to notice categories
              const isAlert = notice.type === 'ALERT' || notice.type === 'সতর্কতা';
              const isInfo = notice.type === 'NOTICE' || notice.type === 'ঘোষণা';
              
              return (
                <div
                  key={idx}
                  className="bg-black/50 border border-white/5 rounded p-5 flex flex-col justify-between hover:border-white/10 transition-colors duration-200"
                >
                  <div className="space-y-3">
                    <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                      isAlert 
                        ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                        : isInfo 
                        ? 'bg-gold/10 text-gold border border-gold/20' 
                        : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    }`}>
                      {notice.type}
                    </span>
                    <p className="text-xs text-gray-400 leading-relaxed pt-1">
                      {notice.msg}
                    </p>
                  </div>

                  <span className="text-[9px] font-mono text-gray-600 block pt-4 mt-2">
                    REGULATION_REF_0{idx + 1}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Extra bottom stamp */}
          <div className="border-t border-white/5 pt-6 mt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 font-mono">
            <span>REGULATORY AGENCY: MINISTRY OF COMMERCE / BSTI ALIGNED</span>
            <span className="text-gold">BANGLADESH GOLD TESTING LABORATORY SYSTEM</span>
          </div>

        </div>

      </div>

    </section>
  );
}
