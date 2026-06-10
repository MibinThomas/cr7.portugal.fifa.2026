'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedStatProps {
  label: string;
  value: number;
  suffix?: string;
  description: string;
}

export default function AnimatedStat({ label, value, suffix = '', description }: AnimatedStatProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 1500; // Fast and snappy
      const incrementTime = Math.max(Math.floor(duration / end), 12);

      const timer = setInterval(() => {
        // Increment by step relative to the size of the target
        const step = Math.max(Math.ceil(end / 80), 1);
        start += step;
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
    <div ref={ref} className="bg-white/5 border border-white/5 backdrop-blur-sm p-4 sm:p-5 rounded-xl">
      <div className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1 flex items-baseline justify-center md:justify-start">
        <span>{count}</span>
        <span className="text-portugal-gold ml-0.5">{suffix}</span>
      </div>
      <div className="text-[10px] font-black text-portugal-gold tracking-widest uppercase mb-2">
        {label}
      </div>
      <div className="text-[11px] text-slate-400 font-medium leading-tight">
        {description}
      </div>
    </div>
  );
}
