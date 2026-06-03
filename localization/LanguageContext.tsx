'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { contentBn } from './content.bn';
import { contentEn } from './content.en';

export type Language = 'bn' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof contentBn;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('bn'); // default is Bangla

  // Sync state with URL or localStorage after mount safely
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get('lang');
    let targetLang: Language | null = null;
    
    if (langParam === 'en' || langParam === 'bn') {
      targetLang = langParam as Language;
      localStorage.setItem('bg_lang', langParam);
    } else {
      const savedLang = localStorage.getItem('bg_lang');
      if (savedLang === 'en' || savedLang === 'bn') {
        targetLang = savedLang as Language;
      }
    }

    if (targetLang && targetLang !== 'bn') {
      const timer = setTimeout(() => {
        setLanguageState(targetLang as Language);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('bg_lang', lang);
    
    // Update URL query parameter without full reload to preserve state & support SEO/deep linking
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.pushState({}, '', url.toString());
  };

  const t = language === 'en' ? contentEn : contentBn;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
