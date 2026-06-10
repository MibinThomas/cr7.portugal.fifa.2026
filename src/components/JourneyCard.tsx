'use client';

import { useEffect, useRef } from 'react';
import { useInView, motion } from 'framer-motion';
import { CR7JourneyItem } from '@/types';
import { Award, Zap } from 'lucide-react';

interface JourneyCardProps {
  milestone: CR7JourneyItem;
  index: number;
  isActive: boolean;
  onVisible: (index: number) => void;
}

export default function JourneyCard({ milestone, index, isActive, onVisible }: JourneyCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, {
    margin: "-30% 0px -40% 0px" // Triggers when card is in the center-ish of viewport
  });

  useEffect(() => {
    if (isInView) {
      onVisible(index);
    }
  }, [isInView, index, onVisible]);

  return (
    <div
      ref={cardRef}
      className={`relative pl-10 sm:pl-16 pb-16 last:pb-6 transition-all duration-500`}
    >
      {/* Dynamic timeline node */}
      <div className="absolute left-[20px] top-1 z-10 flex items-center justify-center transform -translate-x-1/2">
        <motion.div
          animate={{
            scale: isActive ? [1, 1.25, 1] : 1,
            borderColor: isActive ? 'rgba(212, 175, 55, 1)' : 'rgba(255, 255, 255, 0.1)',
            backgroundColor: isActive ? '#0d121f' : '#05080e'
          }}
          transition={{ repeat: isActive ? Infinity : 0, duration: 2 }}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center`}
        >
          <div
            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              isActive ? 'bg-portugal-gold' : 'bg-slate-700'
            }`}
          />
        </motion.div>
      </div>

      {/* Card Body */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`glass-panel p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
          isActive
            ? 'border-portugal-gold/45 bg-navy-card/90 shadow-xl shadow-portugal-gold/5 scale-[1.02]'
            : 'border-white/5 bg-navy-card/40 opacity-50'
        }`}
      >
        {/* Milestone Badge and Year */}
        <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
          <span className={`text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-md border ${
            isActive 
              ? 'bg-portugal-gold/10 text-portugal-gold border-portugal-gold/30' 
              : 'bg-white/5 text-slate-400 border-white/5'
          }`}>
            {milestone.badge}
          </span>
          <span className="text-sm font-extrabold text-portugal-red-light tracking-wide font-mono">
            {milestone.year}
          </span>
        </div>

        {/* Title & Subtitle */}
        <h3 className={`text-xl sm:text-2xl font-black uppercase mb-1 tracking-tight transition-colors duration-300 ${
          isActive ? 'text-white' : 'text-slate-400'
        }`}>
          {milestone.title}
        </h3>
        <h4 className={`text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 transition-colors duration-300 ${
          isActive ? 'text-portugal-gold' : 'text-slate-500'
        }`}>
          {milestone.subtitle}
        </h4>

        {/* Description */}
        <p className={`text-xs sm:text-sm leading-relaxed transition-colors duration-300 ${
          isActive ? 'text-slate-300' : 'text-slate-500'
        }`}>
          {milestone.description}
        </p>

        {/* Action button inside card (Mobile-only reference for image trigger) */}
        {isActive && (
          <div className="mt-4 flex items-center space-x-1.5 text-[10px] text-portugal-gold font-bold uppercase tracking-widest sm:hidden">
            <Zap className="w-3.5 h-3.5 animate-bounce" />
            <span>Active Chapter</span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
