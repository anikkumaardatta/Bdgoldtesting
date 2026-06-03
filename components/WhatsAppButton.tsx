'use client';

import React from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { appConfig } from '@/config/appConfig';
import { MessageSquareCode } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhatsAppButton() {
  const { language } = useLanguage();

  return (
    <div className="fixed bottom-6 right-6 z-55 group">
      {/* Wave pulse decoration */}
      <span className="absolute -inset-1 rounded-full bg-gold/30 blur-sm opacity-75 group-hover:opacity-100 transition-opacity duration-300 animate-ping" />

      <motion.a
        href={appConfig.whatsappTemplate(language)}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Contact Laboratory via WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-gold to-[#B5932B] text-black shadow-xl border border-gold/40 hover:text-white transition-colors duration-300 cursor-pointer"
      >
        <MessageSquareCode className="w-7 h-7" />
        
        {/* Tooltip prompt */}
        <span className="absolute right-16 scale-0 group-hover:scale-100 transition-all duration-300 bg-black/90 text-gold text-[10px] font-bold tracking-widest uppercase py-1.5 px-3 rounded-md shadow border border-gold/30 whitespace-nowrap opacity-0 group-hover:opacity-100 mr-2">
          {language === 'bn' ? 'হোয়াটসঅ্যাপ মেসেজ করুন' : 'WhatsApp Us Directly'}
        </span>
      </motion.a>
    </div>
  );
}
