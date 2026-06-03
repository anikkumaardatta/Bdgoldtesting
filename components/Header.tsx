'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { appConfig } from '@/config/appConfig';
import { Menu, X, Landmark, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll height to add luxury border-glow or dark background glaze
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: t.header.nav.about },
    { href: '#services', label: t.header.nav.services },
    { href: '#machinery', label: t.header.nav.machinery },
    { href: '#process', label: t.header.nav.process },
    { href: '#availability', label: t.header.nav.availability },
    { href: '#faq', label: t.header.nav.faq },
    { href: '#gallery', label: t.header.nav.gallery },
    { href: '#contact', label: t.header.nav.contact },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'bn' ? 'en' : 'bn');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-gold/20 shadow-lg py-3'
          : 'bg-transparent border-b border-white/5 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand/Logo Section */}
          <a href="#hero" className="flex items-center space-x-3 group focus:outline-none">
            <div className="w-10 h-10 rounded border border-gold flex items-center justify-center bg-gold/10 group-hover:bg-gold/20 transition-all duration-300">
              <Landmark className="w-5 h-5 text-gold" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-widest text-gold group-hover:text-white transition-colors duration-300">
                {t.header.logo}
              </span>
              <span className="text-[9px] tracking-widest text-gray-400 font-mono -mt-1 uppercase">
                {t.header.logoSub}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Centered) */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-gray-400 hover:text-gold tracking-wide px-3 py-2 rounded transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA & Language Toggles */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Language Pill Switcher */}
            <button
              id="desktop-lang-toggle"
              onClick={toggleLanguage}
              className="px-3 py-1.5 rounded-full border border-gray-800 text-xs font-mono font-bold hover:border-gold hover:text-gold transition-all duration-300 bg-black/50 text-gray-300 flex items-center space-x-1 cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse mr-1" />
              {t.header.langSwitch}
            </button>

            {/* WhatsApp CTA Dial */}
            <a
              href={appConfig.whatsappTemplate(language)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-gold to-gold-hover text-black px-4 py-2 rounded shadow gold-glow-hover transition-all duration-300 hover:scale-105"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{t.header.cta}</span>
            </a>
          </div>

          {/* Mobile Menu & Lang Switches */}
          <div className="flex items-center lg:hidden space-x-3">
            {/* Lang toggle for mobile handy display */}
            <button
              onClick={toggleLanguage}
              className="px-2.5 py-1 rounded border border-gray-800 text-xs font-mono font-bold bg-black/80 text-gold"
            >
              {t.header.langSwitch}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-400 hover:text-gold focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Slideover */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-black/95 border-b border-gold/10 absolute top-full left-0 right-0 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-sm font-medium text-gray-300 hover:text-gold hover:bg-white/5 px-3 py-2.5 rounded transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-white/10 flex flex-col space-y-3">
                <a
                  href={appConfig.whatsappTemplate(language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-center flex items-center justify-center space-x-2 text-sm font-bold uppercase py-3 rounded bg-gold text-black gold-glow"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>{t.header.cta}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
