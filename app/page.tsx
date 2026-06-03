'use client';

import React from 'react';
import Header from '@/components/Header';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Chairman from '@/sections/Chairman';
import Services from '@/sections/Services';
import Machinery from '@/sections/Machinery';
import Process from '@/sections/Process';
import GoldPine from '@/sections/GoldPine';
import FAQ from '@/sections/FAQ';
import NoticeBoard from '@/sections/NoticeBoard';
import Gallery from '@/sections/Gallery';
import Contact from '@/sections/Contact';
import WhatsAppButton from '@/components/WhatsAppButton';
import Footer from '@/components/Footer';
import { useLanguage } from '@/localization/LanguageContext';

export default function Home() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-100 flex flex-col justify-between selection:bg-gold selection:text-black scroll-smooth">
      
      {/* Dynamic structured JSON-LD schema for SEO credibility */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Bangladesh Gold Testing & Hallmark Center",
            "image": "https://picsum.photos/seed/goldxrf/800/600",
            "@id": "https://bangladeshgold.com",
            "url": "https://bangladeshgold.com",
            "telephone": "+8801711665518",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "A.C. Dhar Road, Kali Bazar, Kazi Bhaban (1st Floor)",
              "addressLocality": "Narayanganj-1400",
              "addressCountry": "BD"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 23.6148,
              "longitude": 90.4998
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Saturday",
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday"
              ],
              "opens": "10:00",
              "closes": "20:30"
            },
            "sameAs": [
              "https://facebook.com/bangladeshgold"
            ]
          })
        }}
      />

      {/* Global Header Navigation */}
      <Header />

      {/* Page Content Modules */}
      <main className="flex-1">
        
        {/* Cinematic Backdrop Hero */}
        <Hero />

        {/* Corporate Legacy & Trust */}
        <About />

        {/* Leadership Pillar Cards */}
        <Chairman />

        {/* Independent Quality Assaying Services */}
        <Services />

        {/* Advanced Diagnostics Machinery tab-card */}
        <Machinery />

        {/* 5-Phase Secure Verification timeline */}
        <Process />

        {/* Checked Gold Material parameter panels */}
        <GoldPine />

        {/* Interactive accordion helpdesk */}
        <FAQ />

        {/* Masonry Lightbox showcase */}
        <Gallery />

        {/* ISO regulatory Notices panels */}
        <NoticeBoard />

        {/* Direct Callback submission forms & Map iframe */}
        <Contact />

      </main>

      {/* Corporate compliance Footer */}
      <Footer />

      {/* Pulsing prefilled WhatsApp widget */}
      <WhatsAppButton />

    </div>
  );
}
