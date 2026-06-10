'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, Shield, User, Info } from 'lucide-react';
import { Player } from '@/types';
import Image from 'next/image';

interface PlayerModalProps {
  player: Player | null;
  onClose: () => void;
}

export default function PlayerModal({ player, onClose }: PlayerModalProps) {
  // Lock scroll when modal is open
  useEffect(() => {
    if (player) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [player]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!player) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Content Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-3xl glass-panel border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 my-8"
        >
          {/* Top colored flag indicator bar */}
          <div className="h-1.5 w-full flex">
            <div className="w-[40%] bg-portugal-green" />
            <div className="w-[60%] bg-portugal-red" />
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-white/5 rounded-full border border-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
            {/* Header section: Badge, Jersey number, Name */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8">
              <div>
                <span className="text-[10px] font-black tracking-widest text-portugal-gold border border-portugal-gold/30 bg-portugal-gold/10 px-3 py-1 rounded-full uppercase block mb-3 w-fit">
                  {player.position}
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                  {player.name}
                </h2>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">
                  Active Club: {player.club}
                </p>
              </div>
              <div className="text-5xl font-black text-portugal-red-light font-mono bg-navy-light px-6 py-3 rounded-2xl border border-white/5">
                #{player.jerseyNumber}
              </div>
            </div>

            {/* Profile Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              
              {/* Player Image Column */}
              <div className="col-span-1 relative h-64 md:h-auto min-h-[260px] rounded-2xl overflow-hidden border border-white/5 bg-white/5">
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 to-transparent z-10" />
                <Image
                  src={player.image}
                  alt={player.name}
                  fill
                  unoptimized
                  className="object-cover object-top animate-fade-in"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority
                />
              </div>
              
              {/* Profile details */}
              <div className="space-y-4">
                <h3 className="text-xs font-black tracking-widest text-portugal-gold uppercase flex items-center space-x-1.5 border-b border-white/5 pb-2">
                  <User className="w-4 h-4 text-portugal-gold" />
                  <span>Profile Overview</span>
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/5">
                    <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Age</span>
                    <span className="text-sm font-extrabold text-white">{player.age} Years</span>
                  </div>
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/5">
                    <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Height</span>
                    <span className="text-sm font-extrabold text-white">{player.height}</span>
                  </div>
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/5">
                    <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Foot</span>
                    <span className="text-sm font-extrabold text-white">{player.preferredFoot}</span>
                  </div>
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/5">
                    <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Caps</span>
                    <span className="text-sm font-extrabold text-white">{player.appearances}</span>
                  </div>
                </div>

                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Biography</span>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {player.bio}
                  </p>
                </div>
              </div>

              {/* Skills breakdown */}
              <div className="space-y-4">
                <h3 className="text-xs font-black tracking-widest text-portugal-gold uppercase flex items-center space-x-1.5 border-b border-white/5 pb-2">
                  <Info className="w-4 h-4 text-portugal-gold" />
                  <span>Attributes Matrix</span>
                </h3>
                
                {player.skills && (
                  <div className="space-y-3 bg-white/5 p-5 rounded-xl border border-white/5">
                    {Object.entries(player.skills).map(([key, val]) => (
                      <div key={key}>
                        <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                          <span>{key}</span>
                          <span className="text-white font-black font-mono">{val}</span>
                        </div>
                        <div className="h-1.5 w-full bg-navy-light rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${val}%` }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="h-full bg-gradient-to-r from-portugal-red to-portugal-green-light rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Achievements Section */}
            {player.achievements && player.achievements.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-black tracking-widest text-portugal-gold uppercase flex items-center space-x-1.5 border-b border-white/5 pb-2">
                  <Award className="w-4 h-4 text-portugal-gold" />
                  <span>Key Honours & Honours List</span>
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {player.achievements.map((ach, idx) => (
                    <div
                      key={idx}
                      className="px-3.5 py-2 rounded-xl bg-portugal-gold/10 border border-portugal-gold/25 text-portugal-gold text-xs font-extrabold flex items-center space-x-2"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
