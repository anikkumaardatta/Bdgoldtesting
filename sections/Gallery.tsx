'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { appConfig } from '@/config/appConfig';
import { ZoomIn, X, Image as ImageIcon, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Gallery() {
  const { t } = useLanguage();
  const [activePhoto, setActivePhoto] = useState<typeof appConfig.galleryImages[0] | null>(null);

  return (
    <section id="gallery" className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
      
      {/* Background visual geometry */}
      <div className="absolute top-0 bottom-0 left-0 right-0 bg-[#070707]/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-gold tracking-widest uppercase block mb-3">
            {t.gallery.tagline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.gallery.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-3 font-sans max-w-xl mx-auto">
            {t.gallery.subtitle}
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
        </div>

        {/* Masonry Photo Grid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {appConfig.galleryImages.map((img, idx) => {
            // Retrieve corresponding translated titles or fallback safely
            const translatedTitle = t.gallery.items[idx]?.title || img.titleKey;
            const translatedCategory = t.gallery.items[idx]?.category || img.categoryKey;

            return (
              <motion.div
                key={img.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setActivePhoto(img)}
                className="group relative h-72 bg-[#121212] rounded-xl overflow-hidden border border-white/5 hover:border-gold/30 gold-glow-hover shadow-lg cursor-pointer transition-all duration-300"
              >
                
                {/* Visual Image Tag */}
                <img
                  src={img.src}
                  alt={translatedTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-90 grayscale-[30%] group-hover:grayscale-0"
                />

                {/* Styled dark fade layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 transition-opacity duration-300" />

                {/* Visual indicators */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/70 flex items-center justify-center text-gold border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-90 group-hover:scale-100">
                  <ZoomIn className="w-4 h-4" />
                </div>

                {/* Overlay Text Details */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col space-y-1.5 text-left">
                  <span className="text-[10px] font-mono font-bold text-gold uppercase tracking-widest">
                    {translatedCategory}
                  </span>
                  <h3 className="font-serif text-sm sm:text-base font-extrabold text-white tracking-wide">
                    {translatedTitle}
                  </h3>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Lightbox Modal */}
        <AnimatePresence>
          {activePhoto && {
            // Retrieve dynamic corresponding title inside modal
            idx: appConfig.galleryImages.indexOf(activePhoto),
            translatedTitle: t.gallery.items[appConfig.galleryImages.indexOf(activePhoto)]?.title || activePhoto.titleKey,
            translatedCategory: t.gallery.items[appConfig.galleryImages.indexOf(activePhoto)]?.category || activePhoto.categoryKey,
          } && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-100 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            >
              {/* Overlay click to exit */}
              <div className="absolute inset-0 cursor-zoom-out" onClick={() => setActivePhoto(null)} />

              <motion.div
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="relative bg-[#121212] border border-gold/30 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl z-110"
              >
                
                {/* Close Button Trigger */}
                <button
                  onClick={() => setActivePhoto(null)}
                  className="absolute top-4 right-4 z-120 p-2 rounded-full bg-black/80 hover:bg-gold text-gray-400 hover:text-black border border-white/5 transition-all duration-300 cursor-pointer"
                  aria-label="Close Lightbox"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Big Image Viewer Container */}
                <div className="relative aspect-video w-full bg-black">
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.titleKey}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Meta details footer inside modal */}
                <div className="p-6 text-left flex flex-col space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-mono font-bold text-gold uppercase tracking-widest px-2 py-0.5 rounded bg-gold/10 border border-gold/20">
                      {t.gallery.items[appConfig.galleryImages.indexOf(activePhoto)]?.category || activePhoto.categoryKey}
                    </span>
                    <span className="text-[10px] text-gray-500 font-mono">
                      IMAGE_ID: BG_LAB_0{activePhoto.id}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-black text-white leading-tight">
                    {t.gallery.items[appConfig.galleryImages.indexOf(activePhoto)]?.title || activePhoto.titleKey}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans pt-1">
                    Authentic state logs confirming structural safety and calibration metrics performed directly within the Bangladesh Gold laboratory facility. No weights are altered or melted during optoelectronic analysis.
                  </p>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

    </section>
  );
}
