'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, Award, Clock } from 'lucide-react';
import { fixtures } from '@/data/fixtures';

export default function FixturesSection() {
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-white/5 text-slate-400 border-white/10';
      case 'Live':
        return 'bg-red-500/10 text-red-400 border-red-500/30 animate-pulse';
      case 'Upcoming':
      default:
        return 'bg-portugal-gold/10 text-portugal-gold border-portugal-gold/30';
    }
  };

  return (
    <section id="fixtures" className="py-24 bg-navy-dark relative overflow-hidden">
      {/* Lights & Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-portugal-red/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-black tracking-[0.2em] text-portugal-red-light uppercase block mb-3">
            Match Schedule
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            World Cup{' '}
            <span className="text-transparent bg-gradient-to-r from-portugal-red-light to-portugal-gold bg-clip-text">
              Campaign
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-xs sm:text-sm font-medium mt-4 leading-relaxed">
            Follow Portugal's fixtures schedule on their road to glory in North America. Track kickoff times, venues, and live match details.
          </p>
        </div>

        {/* Timeline of tickets */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {fixtures.map((fixture, index) => (
            <motion.div
              key={fixture.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel rounded-2xl overflow-hidden border border-white/5 relative flex flex-col md:flex-row items-stretch shadow-lg group hover:border-portugal-gold/15 transition-all duration-300"
            >
              {/* Ticket Left Color Ribbon */}
              <div className="w-full md:w-3.5 bg-gradient-to-b from-portugal-green to-portugal-red flex-shrink-0" />

              {/* Main Ticket Area */}
              <div className="flex-1 p-6 flex flex-col md:flex-row justify-between items-center gap-6 relative">
                
                {/* Visual dotted ticket tear lines */}
                <div className="hidden md:block absolute right-1/4 top-0 bottom-0 border-r border-dashed border-white/10" />

                {/* Left details: Round, Teams */}
                <div className="flex-1 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                  {/* Round Badge */}
                  <div className="bg-white/5 border border-white/5 px-4 py-3 rounded-xl flex-shrink-0">
                    <span className="block text-[8px] text-slate-500 font-black tracking-widest uppercase">Round</span>
                    <span className="text-xs font-black text-white uppercase">{fixture.round}</span>
                  </div>

                  {/* Matchup Banner */}
                  <div className="flex items-center space-x-4">
                    {/* Portugal */}
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-portugal-red flex items-center justify-center text-white border border-white/10 font-black text-sm">
                        POR
                      </div>
                    </div>
                    
                    {/* Versus/Result */}
                    <div className="flex flex-col items-center px-2">
                      {fixture.status === 'Completed' && fixture.result ? (
                        <div className="text-2xl font-black text-white tracking-wider font-mono">
                          {fixture.result.portugal} - {fixture.result.opponent}
                        </div>
                      ) : (
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">VS</span>
                      )}
                    </div>

                    {/* Opponent */}
                    <div className="flex items-center space-x-2">
                      <div className="w-10 h-10 rounded-full bg-navy-light flex items-center justify-center border border-white/10 font-black text-sm relative group-hover:scale-105 transition-transform">
                        <span className="text-lg">{fixture.opponentFlag}</span>
                      </div>
                      <div className="text-left">
                        <span className="text-xs text-slate-400 block font-bold">Opponent</span>
                        <span className="text-sm font-black text-white truncate block max-w-[120px]">{fixture.opponent}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right details: Date & Stadium (Tear-off stub look) */}
                <div className="w-full md:w-1/4 flex-shrink-0 flex flex-col justify-center gap-2.5 text-center md:text-left border-t border-dashed border-white/10 md:border-t-0 pt-6 md:pt-0">
                  <div className="flex items-center space-x-2 text-slate-400 justify-center md:justify-start">
                    <Calendar className="w-3.5 h-3.5 text-portugal-gold" />
                    <span className="text-xs font-bold text-slate-300">{fixture.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-400 justify-center md:justify-start">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-medium">{fixture.time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-400 justify-center md:justify-start">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-medium truncate max-w-[150px]" title={fixture.stadium}>
                      {fixture.stadium}
                    </span>
                  </div>
                </div>
              </div>

              {/* Match Status Badge (absolute corner on desktop, bottom banner on mobile) */}
              <div className="flex-shrink-0 flex items-center justify-center p-4 bg-navy-card md:w-36 border-t md:border-t-0 md:border-l border-white/5 text-center">
                <span className={`text-[9px] font-black tracking-widest uppercase px-3 py-1.5 rounded-full border ${getStatusStyle(fixture.status)}`}>
                  {fixture.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
