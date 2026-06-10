'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number;
  suffix?: string;
  icon: LucideIcon;
  description: string;
}

export default function StatsCard({ title, value, suffix = '', icon: Icon, description }: StatsCardProps) {
  const [count, setCount] = useState(0);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      if (end === 0) return;

      const duration = 2000; // 2 seconds
      const incrementTime = Math.max(Math.floor(duration / end), 15);
      
      const timer = setInterval(() => {
        start += Math.ceil(end / 100); // Step up relative to target size
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(start);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div
      ref={cardRef}
      className="glass-panel glass-panel-hover p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between"
    >
      {/* Decorative colored glow corners */}
      <div className="absolute -top-10 -right-10 w-24 h-24 bg-portugal-gold/5 rounded-full blur-xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-portugal-red/5 rounded-full blur-xl pointer-events-none" />

      <div>
        <div className="flex justify-between items-start mb-6">
          <span className="text-sm font-bold tracking-widest text-slate-400 uppercase">
            {title}
          </span>
          <div className="p-2.5 bg-white/5 rounded-lg border border-white/5 text-portugal-gold">
            <Icon className="w-5 h-5" />
          </div>
        </div>
        
        {/* Count display */}
        <div className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-2">
          {count}
          <span className="text-portugal-gold">{suffix}</span>
        </div>
      </div>

      <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed mt-4">
        {description}
      </p>
    </div>
  );
}
