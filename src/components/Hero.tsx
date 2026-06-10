'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Trophy } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Gradients & Spotlights */}
      <div className="absolute inset-0 bg-navy-dark z-0" />
      
      {/* Background Team Group Photo */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/team-group.jpg"
          alt="Portugal Team Group"
          fill
          unoptimized
          priority
          className="object-cover object-center opacity-55 select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/70 to-navy-dark/25" />
      </div>

      <div className="absolute inset-0 stadium-spotlight z-0 opacity-60" />
      <div className="absolute inset-0 stadium-spotlight-red z-0" />
      <div className="absolute inset-0 stadium-spotlight-green z-0" />
      
      {/* Stadium Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none z-0" />

      {/* Floating particles */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-portugal-red/10 rounded-full blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-portugal-green/10 rounded-full blur-[100px] animate-pulse-slow" />

      {/* Hero content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        {/* Flag badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-portugal-gold/30 bg-navy-card/80 backdrop-blur-md mb-8"
        >
          <div className="flex h-3 w-5 overflow-hidden rounded-[2px] shadow-md border border-white/10">
            <div className="w-[40%] bg-portugal-green" />
            <div className="w-[60%] bg-portugal-red flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-portugal-gold" />
            </div>
          </div>
          <span className="text-[10px] font-black tracking-widest text-portugal-gold uppercase">
            Seleção Nacional A
          </span>
        </motion.div>

        {/* Big Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6 select-none"
        >
          <span className="block text-white">PORTUGAL</span>
          <span className="block bg-gradient-to-r from-portugal-red-light via-portugal-gold to-portugal-green-light bg-clip-text text-transparent filter drop-shadow-lg">
            ROAD TO GLORY
          </span>
          <span className="block text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-[0.3em] text-white/95 mt-4">
            WORLD CUP 2026
          </span>
        </motion.h1>

        {/* Short Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl text-slate-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed mb-10"
        >
          A generation forged in passion, structured in talent, and united under a single golden dream. Exploring the legacy of past champions on our final mission for ultimate football glory.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5"
        >
          <a
            href="#squad"
            className="flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-portugal-red to-portugal-red-light hover:from-portugal-red-light hover:to-portugal-red rounded-lg font-bold text-white uppercase tracking-wider text-sm shadow-xl shadow-portugal-red/20 transition-all hover:scale-105"
          >
            <span>Explore Squad</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#fixtures"
            className="flex items-center justify-center space-x-2 px-8 py-4 bg-navy-card hover:bg-navy-light border border-white/10 hover:border-portugal-gold/30 rounded-lg font-bold text-slate-300 hover:text-white uppercase tracking-wider text-sm transition-all hover:scale-105"
          >
            <Trophy className="w-4 h-4 text-portugal-gold" />
            <span>View Fixtures</span>
          </a>
        </motion.div>
      </div>

      {/* Decorative soccer ball mesh vector (floating & rotating) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.04, scale: 1, rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[500px] h-[500px] md:w-[800px] md:h-[800px] border border-dashed border-white/20 rounded-full pointer-events-none z-0"
        style={{ top: '15%', right: '-10%' }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.03, scale: 1, rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] border border-dashed border-white/20 rounded-full pointer-events-none z-0"
        style={{ bottom: '10%', left: '-15%' }}
      />

      {/* Arrow Down Prompt */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center opacity-65 z-10 pointer-events-none">
        <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase mb-2">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-1.5 h-6 bg-portugal-gold rounded-full"
        />
      </div>
    </section>
  );
}
