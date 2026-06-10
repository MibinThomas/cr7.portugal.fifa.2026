'use client';

import { motion } from 'framer-motion';
import { Shield, Sparkles, Award } from 'lucide-react';
import AnimatedStat from './AnimatedStat';
import { cr7Stats } from '@/data/cr7Stats';

export default function CR7Hero() {
  return (
    <section id="cr7-legend" className="py-24 bg-gradient-to-b from-navy-dark via-navy-card to-navy-dark relative overflow-hidden">
      {/* Background graphic elements */}
      <div className="absolute inset-0 stadium-spotlight z-0 opacity-50" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* Large Jersey Number '7' watermark */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
        <span className="text-[25rem] sm:text-[40rem] md:text-[50rem] font-black text-portugal-red/[0.04] leading-none select-none">
          7
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* CR7 Portrait Placeholder Area (Left Column) */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Ambient glows behind player card */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 bg-portugal-gold/10 rounded-full blur-[80px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 bg-portugal-red/10 rounded-full blur-[60px]" />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-72 h-[420px] sm:w-80 sm:h-[480px] rounded-3xl overflow-hidden glass-panel border border-portugal-gold/30 shadow-2xl flex flex-col justify-between p-6 group"
            >
              {/* Top Banner */}
              <div className="flex justify-between items-center z-10">
                <span className="px-3 py-1 rounded-full text-[9px] font-black tracking-widest text-portugal-gold border border-portugal-gold/30 bg-navy-dark/80 uppercase">
                  Featured Legend
                </span>
                <div className="flex space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-portugal-red" />
                  <div className="w-2.5 h-2.5 rounded-full bg-portugal-green" />
                </div>
              </div>

              {/* Player Graphic (Mockup Vector Card) */}
              <div className="flex-1 flex flex-col items-center justify-center relative select-none">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  className="relative flex flex-col items-center"
                >
                  {/* Glowing jersey graphic mock */}
                  <div className="w-32 h-32 rounded-full border-2 border-dashed border-portugal-gold/20 flex items-center justify-center mb-4 relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-portugal-red to-portugal-red-dark flex items-center justify-center shadow-lg relative overflow-hidden">
                      {/* Diagonal stripe */}
                      <div className="absolute inset-0 bg-portugal-green w-6 transform rotate-45 origin-center -translate-x-4 opacity-75" />
                      <span className="text-4xl font-black text-white relative z-10 tracking-tighter">
                        CR7
                      </span>
                    </div>
                    {/* Floating mini-icons */}
                    <div className="absolute -top-1 -right-1 bg-navy-card p-1.5 rounded-full border border-portugal-gold/40 text-portugal-gold">
                      <Award className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <span className="text-xs font-black tracking-widest text-slate-400 uppercase">
                    Captain • Forward
                  </span>
                </motion.div>
              </div>

              {/* Card Footer details */}
              <div className="bg-navy-dark/80 border border-white/5 backdrop-blur-md p-4 rounded-2xl relative z-10">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-slate-400 font-bold uppercase">Club</span>
                  <span className="text-xs text-white font-extrabold">Al Nassr</span>
                </div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-slate-400 font-bold uppercase">Age</span>
                  <span className="text-xs text-white font-extrabold">41 Years</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400 font-bold uppercase">Caps</span>
                  <span className="text-xs text-portugal-gold font-extrabold">207 Appearances</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* CR7 Biography & Dynamic Stats (Right Column) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-portugal-red-light/30 bg-portugal-red/10 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-portugal-red-light" />
                <span className="text-[10px] font-black tracking-widest text-portugal-red-light uppercase">
                  The Last Dance: World Cup 2026
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight uppercase mb-6 leading-none">
                Cristiano <br className="hidden sm:inline" />
                <span className="text-transparent bg-gradient-to-r from-portugal-red-light via-portugal-gold to-portugal-green-light bg-clip-text">
                  Ronaldo
                </span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                From Madeira streets to the biggest stadiums in the world, Cristiano Ronaldo’s journey is more than football. It is discipline, obsession, sacrifice, leadership, and legacy. In 2026, Portugal’s number 7 carries one final dream — the World Cup. He enters the competition not just as a player, but as the heartbeat of a nation that believes.
              </p>
            </motion.div>

            {/* Grid of animated stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {cr7Stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <AnimatedStat
                    label={stat.label}
                    value={stat.value}
                    suffix={stat.suffix}
                    description={stat.description}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
