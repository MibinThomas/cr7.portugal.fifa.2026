'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Send, Users, Sparkles, Mail, Radio, MessageSquare } from 'lucide-react';

interface PollCandidate {
  id: string;
  name: string;
  number: number;
  votes: number;
}

export default function FanZone() {
  // MOTM voting states
  const [candidates, setCandidates] = useState<PollCandidate[]>([
    { id: 'cr7', name: 'Cristiano Ronaldo', number: 7, votes: 342 },
    { id: 'bruno', name: 'Bruno Fernandes', number: 8, votes: 184 },
    { id: 'bernardo', name: 'Bernardo Silva', number: 10, votes: 125 }
  ]);
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);

  // Newsletter states
  const [email, setEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');

  const totalVotes = candidates.reduce((acc, curr) => acc + curr.votes, 0);

  const handleVote = (id: string) => {
    if (hasVoted) return;
    
    // Add vote locally
    setCandidates(prev => 
      prev.map(cand => cand.id === id ? { ...cand, votes: cand.votes + 1 } : cand)
    );
    setSelectedCandidateId(id);
    setHasVoted(true);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    // Simple email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }

    setNewsletterError('');
    setNewsletterSubmitted(true);
    setEmail('');
  };

  return (
    <section id="fanzone" className="py-24 bg-gradient-to-b from-navy-dark via-navy-card to-navy-dark relative overflow-hidden">
      
      {/* Background decoration elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-portugal-red/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-portugal-green/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-black tracking-[0.2em] text-portugal-gold uppercase block mb-3">
            Armada Fan Zone
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            Fan{' '}
            <span className="text-transparent bg-gradient-to-r from-portugal-gold to-portugal-green-light bg-clip-text">
              Engagement
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-xs sm:text-sm font-medium mt-4 leading-relaxed">
            Cast your vote for the matchday MVP, subscribe to campaign summaries, and join national community channels.
          </p>
        </div>

        {/* Engagement Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Man of the Match Poll (Lg: col-span-7) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 flex flex-col justify-between h-full relative overflow-hidden">
              {/* Colored ribbon detail */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-portugal-red to-portugal-gold" />
              
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center space-x-2">
                    <Radio className="w-5 h-5 text-portugal-red-light animate-pulse" />
                    <span>Man of the Match Poll</span>
                  </h3>
                  <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase">
                    vs Croatia (Completed)
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                  Cast your vote for the outstanding player in our recent 2-1 warm-up victory. The fan poll remains active until the next match kickoff.
                </p>

                {/* Candidate list */}
                <div className="space-y-4 mb-6">
                  {candidates.map((cand) => {
                    const percent = totalVotes > 0 ? Math.round((cand.votes / totalVotes) * 100) : 0;
                    const isSelected = selectedCandidateId === cand.id;
                    
                    return (
                      <div key={cand.id} className="relative">
                        <button
                          disabled={hasVoted}
                          onClick={() => handleVote(cand.id)}
                          className={`w-full text-left p-4.5 rounded-xl border relative overflow-hidden flex justify-between items-center transition-all duration-300 group focus:outline-none ${
                            hasVoted 
                              ? 'border-white/5 bg-navy-dark/40 cursor-default' 
                              : 'border-white/10 hover:border-portugal-gold/30 bg-navy-card/50 hover:bg-navy-card/80 cursor-pointer'
                          }`}
                        >
                          {/* Animated background fill bar when voted */}
                          {hasVoted && (
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${percent}%` }}
                              transition={{ duration: 1, ease: 'easeOut' }}
                              className={`absolute inset-y-0 left-0 z-0 opacity-[0.08] ${
                                isSelected ? 'bg-portugal-gold' : 'bg-white'
                              }`}
                            />
                          )}

                          {/* Candidate info details */}
                          <div className="flex items-center space-x-3.5 relative z-10 select-none">
                            <div className="w-8 h-8 rounded-full bg-navy-light flex items-center justify-center text-xs font-black text-white border border-white/10 font-mono">
                              {cand.number}
                            </div>
                            <div>
                              <span className="text-xs sm:text-sm font-black text-white block uppercase group-hover:text-portugal-gold transition-colors">
                                {cand.name}
                              </span>
                              <span className="text-[9px] font-bold text-slate-500 block uppercase">
                                Jersey #{cand.number} • Forward
                              </span>
                            </div>
                          </div>

                          {/* Results Percentage info */}
                          <div className="relative z-10 flex items-center space-x-3 font-mono">
                            {hasVoted ? (
                              <>
                                <span className={`text-sm sm:text-base font-black ${
                                  isSelected ? 'text-portugal-gold' : 'text-slate-400'
                                }`}>
                                  {percent}%
                                </span>
                                {isSelected && (
                                  <CheckCircle2 className="w-4 h-4 text-portugal-gold" />
                                )}
                              </>
                            ) : (
                              <span className="text-[10px] font-black text-portugal-gold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider">
                                Vote
                              </span>
                            )}
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Vote count status */}
              <div className="border-t border-white/5 pt-5 text-[10px] text-slate-500 flex items-center justify-between font-bold">
                <div className="flex items-center space-x-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>Total Verified Fan Votes: {totalVotes}</span>
                </div>
                {hasVoted && (
                  <span className="text-portugal-gold font-extrabold uppercase tracking-wide">
                    Thank you for voting!
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Column 2: Newsletter & Social CTAs (Lg: col-span-5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Newsletter Sign up card */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 flex flex-col justify-between flex-1 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-portugal-gold to-portugal-green" />

              <div>
                <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center space-x-2 mb-4">
                  <Mail className="w-5 h-5 text-portugal-gold" />
                  <span>Join the Armada</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                  Subscribe to receive team announcements, tactical notes, and ticket alerts delivered directly to your inbox.
                </p>

                <AnimatePresence mode="wait">
                  {!newsletterSubmitted ? (
                    <motion.form
                      key="newsletter-form"
                      onSubmit={handleNewsletterSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3"
                    >
                      <div className="relative">
                        <input
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (newsletterError) setNewsletterError('');
                          }}
                          className="w-full bg-navy-dark border border-white/10 hover:border-white/20 focus:border-portugal-gold rounded-xl py-3 pl-4 pr-12 text-xs font-medium text-slate-100 placeholder-slate-500 focus:outline-none transition-all shadow-inner"
                        />
                        <button
                          type="submit"
                          className="absolute right-2.5 top-1/2 transform -translate-y-1/2 p-1.5 bg-portugal-gold hover:bg-portugal-gold-dark text-navy-dark rounded-lg transition-colors cursor-pointer"
                          aria-label="Submit email"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {newsletterError && (
                        <p className="text-[10px] text-red-400 font-bold uppercase tracking-wider pl-1">
                          {newsletterError}
                        </p>
                      )}
                    </motion.form>
                  ) : (
                    <motion.div
                      key="newsletter-success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-5 rounded-2xl bg-portugal-green/10 border border-portugal-green/20 flex items-start space-x-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-portugal-green-light flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-black text-white uppercase block mb-1">
                          Subscription Verified
                        </span>
                        <p className="text-[11px] text-slate-400 leading-normal font-normal">
                          Welcome to the Armada! You are now subscribed to receive team alerts. Verify your email to complete registration.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="border-t border-white/5 pt-5 text-[9px] text-slate-500 uppercase tracking-widest font-black mt-6">
                Security: No spam • Opt out any time
              </div>
            </div>

            {/* Social media CTA block */}
            <div className="glass-panel p-5 rounded-3xl border border-white/5 grid grid-cols-3 gap-3">
              
              <a
                href="#"
                className="flex flex-col items-center justify-center p-4 bg-navy-dark/40 border border-white/5 rounded-2xl hover:border-portugal-gold/30 hover:bg-navy-dark/80 transition-all text-center group"
              >
                <svg className="w-5 h-5 text-slate-400 group-hover:text-portugal-gold transition-colors mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider">Instagram</span>
              </a>

              <a
                href="#"
                className="flex flex-col items-center justify-center p-4 bg-navy-dark/40 border border-white/5 rounded-2xl hover:border-portugal-gold/30 hover:bg-navy-dark/80 transition-all text-center group"
              >
                <MessageSquare className="w-5 h-5 text-slate-400 group-hover:text-portugal-gold transition-colors mb-2" />
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider">Discord</span>
              </a>

              <a
                href="#"
                className="flex flex-col items-center justify-center p-4 bg-navy-dark/40 border border-white/5 rounded-2xl hover:border-portugal-gold/30 hover:bg-navy-dark/80 transition-all text-center group"
              >
                <Radio className="w-5 h-5 text-slate-400 group-hover:text-portugal-gold transition-colors mb-2" />
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider">Lusa Podcast</span>
              </a>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
