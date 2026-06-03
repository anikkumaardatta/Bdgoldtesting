'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { appConfig } from '@/config/appConfig';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const { language, t } = useLanguage();
  
  // Custom form element state tracking
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    metaType: t.contact.form.metaTypes[0],
    message: '',
  });

  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setFormError('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Quick basic validation parameters
    if (!formData.name.trim()) {
      setFormError(language === 'bn' ? 'অনুগ্রহ করে আপনার নাম দিন।' : 'Please enter your name.');
      return;
    }
    if (!formData.phone.trim()) {
      setFormError(language === 'bn' ? 'অনুগ্রহ করে আপনার মোবাইল নাম্বার দিন।' : 'Please enter your mobile number.');
      return;
    }

    setIsSubmitting(true);

    // Simulate database routing or email transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSuccess(true);
      // Reset form variables
      setFormData({
        name: '',
        email: '',
        phone: '',
        metaType: t.contact.form.metaTypes[0],
        message: '',
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] border-t border-white/5 relative overflow-hidden">
      
      {/* Visual glowing meshes */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-gold tracking-widest uppercase block mb-3">
            {t.contact.tagline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.contact.title}
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
        </div>

        {/* Info & Grid Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-4">
          
          {/* Left Column: Direct Address details & Maps */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            <div className="bg-[#121212] p-8 rounded-xl border border-white/5 space-y-6">
              
              {/* Address detail card */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center border border-gold/40 text-gold shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">
                    {t.contact.addressLabel}
                  </h4>
                  <p className="text-sm text-gray-200 font-sans leading-relaxed">
                    {t.contact.addressValue}
                  </p>
                </div>
              </div>

              {/* Work Hours card */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center border border-gold/40 text-gold shrink-0 mt-1">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">
                    {t.contact.hoursLabel}
                  </h4>
                  <p className="text-sm text-gray-200 font-sans leading-relaxed">
                    {t.contact.hoursValue}
                  </p>
                </div>
              </div>

              {/* Inquiry numbers card */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center border border-gold/40 text-gold shrink-0 mt-1">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    {t.contact.phonesLabel}
                  </h4>
                  <div className="flex flex-col space-y-1 text-sm font-mono text-gray-200 font-semibold">
                    {appConfig.contact.hotlines.map((num) => (
                      <a key={num} href={`tel:${num}`} className="hover:text-gold transition-colors duration-150">
                        {num}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Official email */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center border border-gold/40 text-gold shrink-0 mt-1">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">
                    Official Support Email
                  </h4>
                  <div className="flex flex-col text-sm font-mono text-gray-200 font-semibold">
                    {appConfig.contact.emails.map((e) => (
                      <a key={e} href={`mailto:${e}`} className="hover:text-gold transition-colors duration-150">
                        {e}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Google map iframe wrapper */}
            <div className="bg-[#121212] overflow-hidden rounded-xl border border-white/5 h-64 relative shadow-xl">
              <iframe
                title="Bangladesh Gold Location Map"
                src={appConfig.location.mapsIframeUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full grayscale-[50%] invert-[90%] contrast-[110%]"
              />
            </div>

          </div>

          {/* Right Column: Lab analysis query callback Form */}
          <div className="lg:col-span-7">
            
            <div className="bg-[#121212] border border-white/5 rounded-xl p-8 shadow-2xl relative text-left">
              
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-6 border-l-2 border-gold pl-3 uppercase">
                {t.contact.form.title}
              </h3>

              <AnimatePresence mode="wait">
                {formSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-6 bg-green-500/10 border border-green-500/30 rounded-lg flex flex-col items-center text-center space-y-4 py-12"
                  >
                    <CheckCircle2 className="w-12 h-12 text-green-500 animate-bounce" />
                    <div>
                      <h4 className="font-serif text-base sm:text-lg font-bold text-white">
                        {language === 'bn' ? 'অনুরোধ সফলভাবে গৃহীত হয়েছে' : 'Request Received Successfully'}
                      </h4>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed max-w-md">
                        {t.contact.form.success}
                      </p>
                    </div>
                    <button
                      onClick={() => setFormSuccess(false)}
                      className="px-5 py-2 rounded border border-green-500/40 text-xs font-bold text-green-400 hover:bg-green-500/20 transition-all duration-300 cursor-pointer"
                    >
                      {language === 'bn' ? 'আরেকটি অনুরোধ পাঠান' : 'Submit Another Request'}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-5"
                  >
                    {/* Error Alerts if checked */}
                    {formError && (
                      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded text-xs text-red-400 flex items-center space-x-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name field */}
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[11px] font-mono font-bold text-gray-500 uppercase tracking-widest pl-1">
                          {t.contact.form.name} *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="bg-black/40 border border-white/10 rounded px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-gold transition-colors duration-200"
                          placeholder={language === 'bn' ? 'উদা: শুব্রত সাহা' : 'e.g. Subrata Saha'}
                        />
                      </div>

                      {/* Phone field */}
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[11px] font-mono font-bold text-gray-500 uppercase tracking-widest pl-1">
                          {t.contact.form.phone} *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="bg-black/40 border border-white/10 rounded px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-gold transition-colors duration-200"
                          placeholder="e.g. +880 1711-XXXXXX"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Email field */}
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[11px] font-mono font-bold text-gray-500 uppercase tracking-widest pl-1">
                          {t.contact.form.email}
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="bg-black/40 border border-white/10 rounded px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-gold transition-colors duration-200"
                          placeholder="yourname@corporation.com"
                        />
                      </div>

                      {/* Select Metal analysis type */}
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[11px] font-mono font-bold text-gray-500 uppercase tracking-widest pl-1">
                          {t.contact.form.metaType}
                        </label>
                        <select
                          name="metaType"
                          value={formData.metaType}
                          onChange={handleInputChange}
                          className="bg-black border border-white/10 rounded px-4 py-3 text-sm text-gray-200 focus:outline-none focus:border-gold transition-colors duration-200 cursor-pointer"
                        >
                          {t.contact.form.metaTypes.map((type, idx) => (
                            <option key={idx} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message details box */}
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[11px] font-mono font-bold text-gray-500 uppercase tracking-widest pl-1">
                        {t.contact.form.message}
                      </label>
                      <textarea
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        className="bg-black/40 border border-white/10 rounded px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-gold transition-colors duration-200 resize-none"
                        placeholder={language === 'bn' ? 'ধাতব নমুনার ওজন, পরিমাণ ও প্রয়োজনীয় বিবরণ লিখুন...' : 'Write weight, form (ornament, solid bar) or any requirements...'}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-gold to-gold-hover text-black py-4 rounded shadow hover:scale-[1.01] transition-all duration-300 disabled:opacity-50 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Processing Audit...' : t.contact.form.btn}</span>
                    </button>

                  </motion.form>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
