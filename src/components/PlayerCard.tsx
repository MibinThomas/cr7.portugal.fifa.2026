'use client';

import { Player } from '@/types';
import { Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface PlayerCardProps {
  player: Player;
  onClick: () => void;
}

export default function PlayerCard({ player, onClick }: PlayerCardProps) {
  // Position badges styling mapping
  const getPositionStyle = (pos: string) => {
    switch (pos) {
      case 'Goalkeeper':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'Defender':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Midfielder':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Forward':
      default:
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.4 }}
      onClick={onClick}
      className="glass-panel glass-panel-hover rounded-2xl p-5 relative overflow-hidden cursor-pointer flex flex-col justify-between group"
    >
      {/* Jersey number watermark in the background */}
      <div className="absolute right-3 -bottom-10 select-none pointer-events-none opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-300">
        <span className="text-[9rem] font-black leading-none text-white font-mono">
          {player.jerseyNumber}
        </span>
      </div>

      {/* Decorative top dot */}
      <div className="absolute top-0 right-0 w-16 h-1 bg-gradient-to-l from-portugal-red to-portugal-green opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Top Section */}
      <div>
        <div className="flex justify-between items-center mb-5">
          <span className={`text-[10px] font-black tracking-widest uppercase px-2 py-0.5 rounded border ${getPositionStyle(player.position)}`}>
            {player.position}
          </span>
          <span className="text-xl font-black text-portugal-gold font-mono">
            #{player.jerseyNumber}
          </span>
        </div>

        {/* Player Image Profile Container */}
        <div className="w-full h-44 rounded-xl flex items-center justify-center mb-5 border border-white/5 relative overflow-hidden group-hover:border-portugal-gold/15 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy-dark/60 z-10" />
          <Image
            src={player.image}
            alt={player.name}
            fill
            unoptimized
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        </div>

        {/* Name & Club */}
        <h3 className="text-lg font-black text-white group-hover:text-portugal-gold transition-colors duration-300 truncate">
          {player.name}
        </h3>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-4 truncate">
          {player.club}
        </p>
      </div>

      {/* Mini Stat Footer */}
      <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] text-slate-400 uppercase tracking-widest font-bold">
        <div>
          <span className="block text-[8px] text-slate-500">Goals</span>
          <span className="text-sm font-black text-white font-mono">{player.goals}</span>
        </div>
        <div className="text-right">
          <span className="block text-[8px] text-slate-500">Appearances</span>
          <span className="text-sm font-black text-white font-mono">{player.appearances}</span>
        </div>
      </div>
    </motion.div>
  );
}
