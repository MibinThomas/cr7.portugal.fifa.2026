'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ShieldCheck, RefreshCw } from 'lucide-react';
import { players } from '@/data/players';
import PlayerCard from './PlayerCard';
import PlayerModal from './PlayerModal';
import { Player } from '@/types';

type PositionFilter = 'All' | 'Goalkeepers' | 'Defenders' | 'Midfielders' | 'Forwards';

export default function SquadSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<PositionFilter>('All');
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const filters: { label: PositionFilter; countKey: string | null }[] = [
    { label: 'All', countKey: null },
    { label: 'Goalkeepers', countKey: 'Goalkeeper' },
    { label: 'Defenders', countKey: 'Defender' },
    { label: 'Midfielders', countKey: 'Midfielder' },
    { label: 'Forwards', countKey: 'Forward' },
  ];

  // Filtering + Searching logic
  const filteredPlayers = players.filter((player) => {
    // 1. Search Query Match
    const matchesSearch =
      player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.club.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.position.toLowerCase().includes(searchQuery.toLowerCase());

    // 2. Position Filter Match
    let matchesFilter = true;
    if (activeFilter !== 'All') {
      const targetPos = activeFilter.slice(0, -1); // Trim 's' from filter label (e.g. Defenders -> Defender)
      // Special case goalkeeper
      if (activeFilter === 'Goalkeepers') {
        matchesFilter = player.position === 'Goalkeeper';
      } else {
        matchesFilter = player.position === targetPos;
      }
    }

    return matchesSearch && matchesFilter;
  });

  return (
    <section id="squad" className="py-24 bg-navy-dark relative overflow-hidden">
      {/* Lights & Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-portugal-green/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-black tracking-[0.2em] text-portugal-green-light uppercase block mb-3">
            Armada Lusa
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            The Portugal{' '}
            <span className="text-transparent bg-gradient-to-r from-portugal-green-light to-portugal-gold bg-clip-text">
              Squad
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-xs sm:text-sm font-medium mt-4 leading-relaxed">
            Search and filter the official roster representing Portugal at the FIFA World Cup 2026. Click a card to view detailed player statistics and career history.
          </p>
        </div>

        {/* Search & Filter Controls Grid */}
        <div className="flex flex-col md:flex-row gap-5 justify-between items-center mb-12 bg-navy-card/50 border border-white/5 p-6 rounded-2xl backdrop-blur-md">
          {/* Search box */}
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by name, club, position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-navy-dark border border-white/10 hover:border-white/20 focus:border-portugal-gold rounded-xl py-3 pl-10 pr-4 text-xs font-medium text-slate-100 placeholder-slate-500 focus:outline-none transition-all shadow-inner"
            />
          </div>

          {/* Position Filters */}
          <div className="flex flex-wrap items-center gap-2 max-w-full overflow-x-auto py-1 scrollbar-none">
            {filters.map((filter) => {
              const active = activeFilter === filter.label;
              return (
                <button
                  key={filter.label}
                  onClick={() => setActiveFilter(filter.label)}
                  className={`px-4.5 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all duration-300 ${
                    active
                      ? 'bg-gradient-to-r from-portugal-red to-portugal-red-dark text-white border-portugal-red-light/40 shadow-lg shadow-portugal-red/10'
                      : 'bg-navy-dark text-slate-400 border-white/5 hover:border-white/10 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Player Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredPlayers.map((player) => (
              <motion.div
                key={player.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <PlayerCard
                  player={player}
                  onClick={() => setSelectedPlayer(player)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state details */}
        {filteredPlayers.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 bg-navy-card/20 rounded-2xl border border-dashed border-white/5 text-center mt-6"
          >
            <RefreshCw className="w-8 h-8 text-slate-600 animate-spin-slow mb-4" />
            <h3 className="text-md font-extrabold text-white uppercase tracking-wider">No Squad Members Found</h3>
            <p className="text-xs text-slate-500 max-w-xs mt-2 leading-relaxed">
              We couldn't find any squad members matching your search query. Try clearing your filters or testing another name.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('All');
              }}
              className="mt-6 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-bold uppercase text-white tracking-wider transition-all"
            >
              Reset Search
            </button>
          </motion.div>
        )}

        {/* Player Detail Modal */}
        <PlayerModal
          player={selectedPlayer}
          onClose={() => setSelectedPlayer(null)}
        />
      </div>
    </section>
  );
}
