'use client';

import React from 'react';
import { useLanguage } from '@/localization/LanguageContext';
import { UserCheck, Star, Sparkles, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function Chairman() {
  const { t } = useLanguage();

  return (
    <section id="chairman" className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
      
      {/* Background visual geometry */}
      <div className="absolute top-0 left-0 right-0 h-[100px] bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-gold tracking-widest uppercase block mb-3">
            {t.chairmen.tagline}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.chairmen.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-3 font-sans max-w-xl mx-auto">
            {t.chairmen.subtitle}
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {t.chairmen.members.map((member, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.01 }}
              className="bg-[#121212] rounded-xl p-8 border border-white/5 hover:border-gold/30 shadow-2xl transition-all duration-300 relative group"
            >
              {/* Gold corners to reinforce premium corporate structure */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/40 rounded-tl group-hover:border-gold transition-colors duration-300" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/40 rounded-tr group-hover:border-gold transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/40 rounded-bl group-hover:border-gold transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/40 rounded-br group-hover:border-gold transition-colors duration-300" />

              <div className="flex flex-col space-y-5">
                
                {/* Visual Avatar Placeholder representing professional portraits */}
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded bg-gradient-to-br from-gold/5 via-gold/15 to-transparent flex items-center justify-center border border-gold/30">
                    {/* Generates a neat placeholder using a beautiful business logo/icon */}
                    <UserCheck className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-gold transition-colors duration-200">
                      {member.name}
                    </h3>
                    <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 mt-1 rounded bg-gold/10 text-gold border border-gold/20 text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase">
                      <Award className="w-3 h-3 mr-1" />
                      {member.role}
                    </div>
                  </div>
                </div>

                {/* Profile Bio */}
                <p className="text-xs text-gray-400 leading-relaxed font-sans pt-2 border-t border-white/5">
                  {member.bio}
                </p>

                {/* Corporate Assurances Indicator inside footer */}
                <div className="flex items-center justify-between text-[10px] text-gray-600 font-mono pt-4 border-t border-white/5">
                  <span>SYSTEM_CODE: BG_{member.name.split(' ')[0].toUpperCase()}</span>
                  <div className="flex items-center text-green-500 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse mr-1" />
                    AUTHORIZED VERIFIER
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
}
