'use client';

import { motion } from 'framer-motion';
import { Trophy, Shield, Calendar, Award, CheckCircle } from 'lucide-react';
import { achievements } from '@/data/achievements';

export default function AchievementsSection() {
  const getIcon = (id: string) => {
    switch (id) {
      case 'euro-2016':
      case 'nl-2019':
        return <Trophy className="w-5 h-5 text-portugal-gold fill-portugal-gold/10" />;
      case 'wc-2026':
        return <CheckCircle className="w-5 h-5 text-portugal-red-light" />;
      default:
        return <Award className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <section id="legacy" className="py-24 bg-navy-dark relative overflow-hidden">
      {/* Lights & Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-portugal-gold/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-black tracking-[0.2em] text-portugal-gold uppercase block mb-3">
            Honours & Milestones
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            Our Historic{' '}
            <span className="text-transparent bg-gradient-to-r from-portugal-gold to-portugal-red bg-clip-text">
              Legacy
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-xs sm:text-sm font-medium mt-4 leading-relaxed">
            Relive the greatest milestones in Portuguese football history. From Eusébio's bronze run in 1966 to continental supremacy and the 2026 quest.
          </p>
        </div>

        {/* Timeline body */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-4 sm:left-1/2 transform sm:-translate-x-1/2 top-4 bottom-4 w-0.5 bg-white/5" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {achievements.map((ach, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={ach.id}
                  className={`flex flex-col sm:flex-row items-stretch ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  } relative pl-10 sm:pl-0`}
                >
                  {/* Timeline circle node */}
                  <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 top-2 z-10">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-10% 0px" }}
                      className="w-9 h-9 rounded-full bg-navy-card border border-portugal-gold/30 flex items-center justify-center shadow-lg text-portugal-gold"
                    >
                      {getIcon(ach.id)}
                    </motion.div>
                  </div>

                  {/* Left spacer for desktop (takes space on opposite side) */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Content card */}
                  <div className="w-full sm:w-1/2 sm:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -25 : 25 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-10% 0px" }}
                      transition={{ duration: 0.6 }}
                      className="glass-panel p-6 sm:p-7 rounded-2xl relative overflow-hidden group hover:border-portugal-gold/15 transition-all duration-300"
                    >
                      {/* Year backdrop label */}
                      <span className="absolute right-4 top-4 text-3xl font-black text-white/5 tracking-tighter select-none font-mono">
                        {ach.year}
                      </span>

                      {/* Header details */}
                      <div className="flex items-center space-x-2.5 mb-4">
                        <span className="px-2.5 py-0.5 rounded text-[8px] font-black uppercase bg-portugal-gold/10 text-portugal-gold border border-portugal-gold/25">
                          {ach.badge}
                        </span>
                        <span className="text-xs font-bold text-slate-500 font-mono flex items-center space-x-1">
                          <Calendar className="w-3 h-3 text-slate-500" />
                          <span>{ach.year}</span>
                        </span>
                      </div>

                      {/* Title & description */}
                      <h3 className="text-lg font-black text-white uppercase tracking-tight mb-1 group-hover:text-portugal-gold transition-colors">
                        {ach.title}
                      </h3>
                      <h4 className="text-xs font-bold text-portugal-red-light uppercase tracking-wider mb-3.5">
                        {ach.subtitle}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                        {ach.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
