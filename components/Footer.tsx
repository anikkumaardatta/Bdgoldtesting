'use client';

import React from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { appConfig } from '@/config/appConfig';
import { Landmark, Phone, Mail, MapPin, Facebook, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-black text-gray-400 font-sans border-t border-white/5 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded border border-gold flex items-center justify-center bg-gold/5">
                <Landmark className="w-4 h-4 text-gold" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-md font-bold tracking-wider text-gold">
                  {t.header.logo}
                </span>
                <span className="text-[7px] tracking-widest text-gray-500 font-mono">
                  {t.header.logoSub}
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-sans pt-2">
              {t.footer.desc}
            </p>
            {/* Social handles */}
            <div className="flex items-center space-x-3 pt-3">
              <a
                href={appConfig.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded bg-white/5 flex items-center justify-center hover:bg-gold hover:text-black transition-all duration-300 text-gray-300 border border-white/5"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={appConfig.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded bg-white/5 flex items-center justify-center hover:bg-gold hover:text-black transition-all duration-300 text-gray-300 border border-white/5"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white text-xs font-mono font-bold uppercase tracking-widest mb-6 border-l-2 border-gold pl-3">
              {t.footer.linksTitle}
            </h3>
            <ul className="space-y-3 text-xs text-gray-400">
              <li>
                <a href="#about" className="hover:text-gold flex items-center transition-colors duration-200">
                  <ArrowUpRight className="w-3 h-3 text-gold/60 mr-1.5" />
                  {t.header.nav.about}
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-gold flex items-center transition-colors duration-200">
                  <ArrowUpRight className="w-3 h-3 text-gold/60 mr-1.5" />
                  {t.header.nav.process}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-gold flex items-center transition-colors duration-200">
                  <ArrowUpRight className="w-3 h-3 text-gold/60 mr-1.5" />
                  {t.header.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-gold flex items-center transition-colors duration-200">
                  <ArrowUpRight className="w-3 h-3 text-gold/60 mr-1.5" />
                  {t.header.nav.faq}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-gold flex items-center transition-colors duration-200">
                  <ArrowUpRight className="w-3 h-3 text-gold/60 mr-1.5" />
                  {t.header.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Core Purity services */}
          <div>
            <h3 className="text-white text-xs font-mono font-bold uppercase tracking-widest mb-6 border-l-2 border-gold pl-3">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-3 text-xs text-gray-400">
              {t.services.items.slice(0, 5).map((srv) => (
                <li key={srv.id}>
                  <a href="#services" className="hover:text-gold flex items-center transition-colors duration-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/50 mr-2.5" />
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Direct Call */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-white text-xs font-mono font-bold uppercase tracking-widest mb-2 border-l-2 border-gold pl-3">
              {t.contact.tagline}
            </h3>
            <div className="flex items-start space-x-3 text-xs leading-relaxed">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>{appConfig.location.fullAddress}</span>
            </div>
            <div className="flex items-start space-x-3 text-xs pt-1">
              <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div className="flex flex-col space-y-1">
                {appConfig.contact.hotlines.map((num) => (
                  <a key={num} href={`tel:${num}`} className="hover:text-gold transition-colors duration-150 font-mono">
                    {num}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-start space-x-3 text-xs pt-1">
              <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div className="flex flex-col">
                {appConfig.contact.emails.map((e) => (
                  <a key={e} href={`mailto:${e}`} className="hover:text-gold transition-colors duration-150 font-mono">
                    {e}
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="border-t border-white/5 pt-8 mt-12 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500">
          <p className="text-center sm:text-left mb-4 sm:mb-0">
            {t.footer.disclaimer}
          </p>
          <div className="flex space-x-4">
            <a href="#notices" className="hover:text-gold hover:underline">
              Legal Framework
            </a>
            <span>•</span>
            <a href="#notices" className="hover:text-gold hover:underline">
              Warning System
            </a>
            <span>•</span>
            <span className="font-mono text-gold/80">
              XRF Laboratory Certified
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
