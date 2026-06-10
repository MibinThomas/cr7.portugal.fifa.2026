'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { cr7Journey } from '@/data/cr7Journey';
import JourneyCard from './JourneyCard';
import { Trophy, Shield, Star, Award, ChevronDown } from 'lucide-react';
import Image from 'next/image';

export default function CR7Journey() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll tracking for the vertical progress line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const activeMilestone = cr7Journey[activeIndex];

  // Helper to resolve decorative icon for active stage
  const getStageIcon = (id: string) => {
    switch (id) {
      case 'madeira':
        return <Star className="w-8 h-8 text-portugal-gold animate-bounce" />;
      case 'sporting':
        return <Shield className="w-8 h-8 text-portugal-green-light" />;
      case 'man-united-1':
      case 'man-united-2':
        return <Trophy className="w-8 h-8 text-portugal-red-light" />;
      case 'real-madrid':
        return <Award className="w-8 h-8 text-portugal-gold" />;
      case 'juventus':
        return <Trophy className="w-8 h-8 text-slate-100" />;
      case 'al-nassr':
        return <Star className="w-8 h-8 text-portugal-gold" />;
      case 'portugal-legacy':
      case 'world-cup-2026':
      default:
        return <Shield className="w-8 h-8 text-portugal-gold" />;
    }
  };

  return (
    <section
      id="cr7-journey"
      ref={containerRef}
      className="py-24 bg-navy-dark relative overflow-hidden"
    >
      {/* Background spotlights & visual design */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-portugal-red/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-portugal-green/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-portugal-gold/30 bg-portugal-gold/10 mb-4"
          >
            <Trophy className="w-3.5 h-3.5 text-portugal-gold" />
            <span className="text-[10px] font-black tracking-widest text-portugal-gold uppercase">
              CR7 Chronicles
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight"
          >
            CR7: The Journey of{' '}
            <span className="text-transparent bg-gradient-to-r from-portugal-gold to-portugal-red bg-clip-text">
              A Legend
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-slate-400 text-xs sm:text-sm font-medium mt-4 leading-relaxed"
          >
            Scroll through the chapters of an extraordinary career. Trace his ascent from the volcanic streets of Madeira to the ultimate World Cup mission.
          </motion.p>

          {/* Mini-map Stage Indicator / Timeline Dots */}
          <div className="flex justify-center items-center space-x-2.5 mt-8 overflow-x-auto py-3 max-w-full px-4 scrollbar-none">
            {cr7Journey.map((item, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    const el = document.getElementById(`journey-card-${index}`);
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                  }}
                  className={`flex flex-col items-center flex-shrink-0 focus:outline-none group`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      active
                        ? 'border-portugal-gold bg-portugal-gold/25 scale-110 shadow-lg shadow-portugal-gold/10'
                        : 'border-white/10 bg-navy-card group-hover:border-white/30'
                    }`}
                  >
                    <span className={`text-[9px] font-black transition-colors ${
                      active ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                    }`}>
                      {index + 1}
                    </span>
                  </div>
                  <span className={`text-[8px] font-bold tracking-wider uppercase mt-1 transition-colors ${
                    active ? 'text-portugal-gold' : 'text-slate-600 group-hover:text-slate-400'
                  }`}>
                    {item.year.split('–')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dual Column Storyboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
          
          {/* Left Column: Sticky Themed Interactive Display (Desktop-only sticky layout) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28 h-[550px] self-start z-20">
            <motion.div
              layout
              className="w-full h-full rounded-3xl relative overflow-hidden glass-panel border border-white/5 flex flex-col justify-between p-8"
            >
              {/* Active Milestone Background Image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.12 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 z-0"
                >
                  <Image
                    src={activeMilestone.image}
                    alt={activeMilestone.title}
                    fill
                    unoptimized
                    className="object-cover object-top"
                    sizes="33vw"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Overlay graphics */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-transparent z-10" />
              <div className="absolute -inset-1 bg-gradient-to-tr from-portugal-red/10 via-transparent to-portugal-green/10 opacity-70 z-0 pointer-events-none" />

              {/* Spotlight beam */}
              <div className="absolute inset-x-0 -top-1/4 h-3/4 bg-radial from-portugal-gold/10 to-transparent pointer-events-none" />

              {/* Floating element 1: Giant watermark text */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                <span className="text-[20rem] font-black text-white/[0.01] tracking-tighter">
                  {activeIndex + 1}
                </span>
              </div>

              {/* Card Header */}
              <div className="flex justify-between items-center z-20">
                <div className="flex items-center space-x-2">
                  <div className="flex h-3 w-5 overflow-hidden rounded-[2px] border border-white/10">
                    <div className="w-[40%] bg-portugal-green" />
                    <div className="w-[60%] bg-portugal-red flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-portugal-gold" />
                    </div>
                  </div>
                  <span className="text-[9px] font-black tracking-widest text-slate-400 uppercase">
                    Seleção Legend Campaign
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-black tracking-wider text-portugal-gold uppercase">
                    Chapter {activeIndex + 1} of 9
                  </span>
                </div>
              </div>

              {/* Dynamic Center Visual Frame */}
              <div className="flex-1 flex flex-col items-center justify-center relative z-20 my-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMilestone.id}
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center"
                  >
                    {/* Themed Image frame representing the milestone */}
                    <div className="w-32 h-32 rounded-2xl border border-portugal-gold/30 flex items-center justify-center relative mb-6 shadow-2xl overflow-hidden bg-navy-dark">
                      {/* Interactive pulsing glow */}
                      <div className="absolute -inset-1 w-full h-full rounded-2xl bg-portugal-gold/10 blur-sm animate-ping pointer-events-none z-0" />
                      <Image
                        src={activeMilestone.image}
                        alt={activeMilestone.title}
                        fill
                        unoptimized
                        className="object-cover object-top relative z-10"
                        sizes="128px"
                      />
                    </div>

                    <div className="text-center px-4 max-w-sm">
                      <span className="text-2xl font-black text-white block uppercase tracking-tight mb-1">
                        {activeMilestone.title}
                      </span>
                      <span className="text-sm font-bold text-portugal-gold block uppercase tracking-widest">
                        {activeMilestone.year}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Card Footer detail summary */}
              <div className="bg-navy-dark/70 border border-white/5 backdrop-blur-md p-5 rounded-2xl relative z-20">
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-2">
                  Key Historical Milestone:
                </p>
                <div className="text-xs text-slate-300 leading-relaxed italic">
                  "{activeMilestone.subtitle}"
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Scrolling Milestone Cards */}
          <div className="col-span-1 lg:col-span-7 relative pl-4 sm:pl-8">
            
            {/* Scroll Progress Line background */}
            <div className="absolute left-[20px] top-4 bottom-4 w-0.5 bg-white/5" />
            
            {/* Animated Scroll Progress Line overlay */}
            <motion.div
              style={{ scaleY }}
              className="absolute left-[20px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-portugal-red via-portugal-gold to-portugal-green origin-top z-10"
            />

            {/* Render Milestone cards */}
            <div className="space-y-6">
              {cr7Journey.map((milestone, index) => (
                <div key={milestone.id} id={`journey-card-${index}`}>
                  <JourneyCard
                    milestone={milestone}
                    index={index}
                    isActive={index === activeIndex}
                    onVisible={setActiveIndex}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
