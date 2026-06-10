'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Info, Shuffle } from 'lucide-react';

interface TacticalPlayer {
  name: string;
  jersey: number;
  position: string;
  club: string;
  coords: {
    '4-3-3': { bottom: string; left: string };
    '4-2-3-1': { bottom: string; left: string };
  };
}

const formationPlayers: TacticalPlayer[] = [
  {
    name: "Diogo Costa",
    jersey: 22,
    position: "Goalkeeper",
    club: "FC Porto",
    coords: {
      '4-3-3': { bottom: '5%', left: '50%' },
      '4-2-3-1': { bottom: '5%', left: '50%' }
    }
  },
  {
    name: "Nuno Mendes",
    jersey: 19,
    position: "Left Back",
    club: "Paris SG",
    coords: {
      '4-3-3': { bottom: '24%', left: '15%' },
      '4-2-3-1': { bottom: '24%', left: '15%' }
    }
  },
  {
    name: "Diogo Dalot",
    jersey: 2,
    position: "Center Back (L)",
    club: "Manchester Utd",
    coords: {
      '4-3-3': { bottom: '20%', left: '38%' },
      '4-2-3-1': { bottom: '20%', left: '38%' }
    }
  },
  {
    name: "Rúben Dias",
    jersey: 4,
    position: "Center Back (R)",
    club: "Manchester City",
    coords: {
      '4-3-3': { bottom: '20%', left: '62%' },
      '4-2-3-1': { bottom: '20%', left: '62%' }
    }
  },
  {
    name: "João Cancelo",
    jersey: 20,
    position: "Right Back",
    club: "Al Hilal",
    coords: {
      '4-3-3': { bottom: '24%', left: '85%' },
      '4-2-3-1': { bottom: '24%', left: '85%' }
    }
  },
  {
    name: "João Palhinha",
    jersey: 6,
    position: "Defensive Midfielder",
    club: "Bayern Munich",
    coords: {
      '4-3-3': { bottom: '42%', left: '50%' },
      '4-2-3-1': { bottom: '38%', left: '35%' }
    }
  },
  {
    name: "Vitinha",
    jersey: 23,
    position: "Central Midfielder (L)",
    club: "Paris SG",
    coords: {
      '4-3-3': { bottom: '55%', left: '32%' },
      '4-2-3-1': { bottom: '38%', left: '65%' }
    }
  },
  {
    name: "Bernardo Silva",
    jersey: 10,
    position: "Central Midfielder (R)",
    club: "Manchester City",
    coords: {
      '4-3-3': { bottom: '55%', left: '68%' },
      '4-2-3-1': { bottom: '52%', left: '50%' } // Playmaker role in 4-2-3-1
    }
  },
  {
    name: "Bruno Fernandes",
    jersey: 8,
    position: "Attacking Midfielder",
    club: "Manchester Utd",
    coords: {
      '4-3-3': { bottom: '68%', left: '50%' }, // Attacking CM in 4-3-3
      '4-2-3-1': { bottom: '65%', left: '80%' } // Right wing in 4-2-3-1
    }
  },
  {
    name: "Rafael Leão",
    jersey: 17,
    position: "Left Winger",
    club: "AC Milan",
    coords: {
      '4-3-3': { bottom: '78%', left: '20%' },
      '4-2-3-1': { bottom: '65%', left: '20%' }
    }
  },
  {
    name: "Cristiano Ronaldo",
    jersey: 7,
    position: "Striker",
    club: "Al Nassr",
    coords: {
      '4-3-3': { bottom: '85%', left: '50%' },
      '4-2-3-1': { bottom: '85%', left: '50%' }
    }
  }
];

type FormationType = '4-3-3' | '4-2-3-1';

export default function FormationSection() {
  const [formation, setFormation] = useState<FormationType>('4-3-3');
  const [hoveredPlayer, setHoveredPlayer] = useState<TacticalPlayer | null>(null);

  return (
    <section id="formation" className="py-24 bg-gradient-to-b from-navy-dark via-navy-card to-navy-dark relative overflow-hidden">
      
      {/* Background decoration elements */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-portugal-green/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-portugal-red/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-black tracking-[0.2em] text-portugal-gold uppercase block mb-3">
            Tactical Pitch
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            Lineup &{' '}
            <span className="text-transparent bg-gradient-to-r from-portugal-gold to-portugal-green-light bg-clip-text">
              Formation
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-xs sm:text-sm font-medium mt-4 leading-relaxed">
            Analyze the projected structural layouts of the Seleção das Quinas. Toggle between different tactical templates to see player placements.
          </p>
        </div>

        {/* Formation Switcher Controls */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-navy-dark border border-white/5 rounded-2xl p-1.5 backdrop-blur-md">
            {(['4-3-3', '4-2-3-1'] as FormationType[]).map((f) => (
              <button
                key={f}
                onClick={() => setFormation(f)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                  formation === f
                    ? 'bg-gradient-to-r from-portugal-green to-portugal-green-dark text-white border-b-2 border-portugal-gold/40 shadow-lg shadow-portugal-green/10'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{f} Formation</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tactical Pitch Wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Tactical Pitch Canvas (Left/Center Column) */}
          <div className="col-span-1 lg:col-span-8 flex justify-center">
            <div className="w-full max-w-[550px] aspect-[3/4] sm:aspect-[4/5] md:aspect-[3/4] pitch-bg border-4 border-white/20 rounded-3xl p-4 shadow-2xl relative overflow-hidden flex flex-col justify-between select-none">
              
              {/* Pitch lines rendering */}
              {/* Center Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[28%] aspect-square border-2 border-white/10 rounded-full" />
              {/* Center Line */}
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/10" />

              {/* Goal Area (Top) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[48%] h-[15%] border-b-2 border-x-2 border-white/15" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[22%] h-[6%] border-b border-x border-white/15" />

              {/* Goal Area (Bottom) */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[48%] h-[15%] border-t-2 border-x-2 border-white/15" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[22%] h-[6%] border-t border-x border-white/15" />

              {/* Pitch Texture Overlays */}
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.025)_50%,transparent_50%)] bg-[size:100%_8%] pointer-events-none" />

              {/* Player Nodes Mapping */}
              <div className="absolute inset-0 z-10">
                {formationPlayers.map((player) => {
                  const activeCoords = player.coords[formation];
                  return (
                    <motion.div
                      key={player.name}
                      style={{
                        bottom: activeCoords.bottom,
                        left: activeCoords.left,
                        transform: 'translate(-50%, 50%)'
                      }}
                      className="absolute transform -translate-x-1/2 translate-y-1/2 cursor-pointer z-20 group"
                      onMouseEnter={() => setHoveredPlayer(player)}
                      onMouseLeave={() => setHoveredPlayer(null)}
                      onTouchStart={() => setHoveredPlayer(player)}
                      animate={{
                        bottom: activeCoords.bottom,
                        left: activeCoords.left
                      }}
                      transition={{ type: 'spring', stiffness: 100, damping: 14 }}
                    >
                      {/* Pulsing selection halo */}
                      <div className="absolute -inset-2 rounded-full bg-portugal-gold/0 group-hover:bg-portugal-gold/15 group-hover:scale-110 blur-xs transition-all duration-300 pointer-events-none" />

                      {/* Rounded Jersey Node */}
                      <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-portugal-red-dark via-portugal-red to-portugal-red-light border-2 border-portugal-gold shadow-lg flex items-center justify-center text-xs sm:text-sm font-black text-white font-mono group-hover:scale-105 transition-transform">
                        {/* Captain Armband Tag for CR7 */}
                        {player.jersey === 7 && (
                          <div className="absolute -top-1 -right-1 bg-portugal-gold text-[8px] font-black text-navy-dark px-1 rounded border border-white/10">
                            C
                          </div>
                        )}
                        {player.jersey}
                      </div>

                      {/* Mini Name Label below player */}
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-navy-dark/95 border border-white/5 backdrop-blur-md px-2 py-0.5 rounded text-[8px] sm:text-[9px] font-extrabold text-slate-300 group-hover:text-white group-hover:border-portugal-gold/30 transition-colors shadow">
                        {player.name.split(' ').pop()}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Details Sidebar Column */}
          <div className="col-span-1 lg:col-span-4 flex flex-col justify-center">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 relative overflow-hidden min-h-[320px] flex flex-col justify-between">
              
              {/* Corner ambient glows */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-portugal-green/10 rounded-full blur-xl pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-28 h-28 bg-portugal-red/10 rounded-full blur-xl pointer-events-none" />

              <AnimatePresence mode="wait">
                {hoveredPlayer ? (
                  <motion.div
                    key={hoveredPlayer.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                      <div>
                        <span className="text-[9px] font-black tracking-widest text-portugal-gold uppercase block mb-1">
                          Active Selection
                        </span>
                        <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                          {hoveredPlayer.name}
                        </h3>
                      </div>
                      <div className="text-3xl font-black text-portugal-red-light font-mono bg-white/5 border border-white/5 px-4 py-2 rounded-xl">
                        #{hoveredPlayer.jersey}
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div className="bg-navy-dark/50 border border-white/5 p-3.5 rounded-xl">
                        <span className="block text-[9px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">Tactical Role</span>
                        <span className="text-xs sm:text-sm font-extrabold text-white">{hoveredPlayer.position}</span>
                      </div>
                      <div className="bg-navy-dark/50 border border-white/5 p-3.5 rounded-xl">
                        <span className="block text-[9px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">Active Club</span>
                        <span className="text-xs sm:text-sm font-extrabold text-white">{hoveredPlayer.club}</span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="default-prompt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-10 my-auto"
                  >
                    <Info className="w-10 h-10 text-portugal-gold mb-4 animate-bounce" />
                    <h3 className="text-sm font-black text-white uppercase tracking-wider">Tactical Breakdown</h3>
                    <p className="text-xs text-slate-400 max-w-xs mt-2 leading-relaxed font-normal">
                      Hover over or tap any position on the tactical football pitch layout to analyze player data, jersey numbers, and club alignments.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Static formation details */}
              <div className="border-t border-white/5 pt-6 text-[10px] text-slate-500 flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-portugal-green animate-pulse" />
                <span className="font-medium">Selected System: {formation} (Attacking variant)</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
