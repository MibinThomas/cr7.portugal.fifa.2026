import { Shield, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-dark border-t border-white/5 py-12 relative overflow-hidden">
      {/* Subtle stadium grid pattern background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo and Brand */}
          <div className="col-span-1 md:col-span-2">
            <a href="#home" className="flex items-center space-x-3 mb-4 group">
              <div className="relative">
                <Shield className="w-8 h-8 text-portugal-gold fill-portugal-gold/10" />
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white">
                  7
                </div>
              </div>
              <div>
                <span className="text-md font-black tracking-widest text-white block">
                  PORTUGAL
                </span>
                <span className="text-[9px] font-bold text-portugal-gold tracking-[0.2em] block uppercase -mt-1">
                  Road to 2026
                </span>
              </div>
            </a>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed mb-6">
              A premium fan celebration of the Portugal National Football Team on their quest for glory at the FIFA World Cup 2026. Join the Armada and follow the journey.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-navy-card rounded-md border border-white/5 text-slate-400 hover:text-portugal-gold hover:border-portugal-gold/30 transition-all" aria-label="Twitter">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
              </a>
              <a href="#" className="p-2 bg-navy-card rounded-md border border-white/5 text-slate-400 hover:text-portugal-gold hover:border-portugal-gold/30 transition-all" aria-label="Youtube">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" /><path d="m10 15 5-3-5-3z" /></svg>
              </a>
              <a href="#" className="p-2 bg-navy-card rounded-md border border-white/5 text-slate-400 hover:text-portugal-gold hover:border-portugal-gold/30 transition-all" aria-label="Github">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="text-sm font-extrabold tracking-widest text-white uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#home" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Campaign Home
                </a>
              </li>
              <li>
                <a href="#overview" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Overview & Stats
                </a>
              </li>
              <li>
                <a href="#cr7-legend" className="text-slate-400 hover:text-white text-sm transition-colors">
                  CR7 Story
                </a>
              </li>
              <li>
                <a href="#squad" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Squad & Profile
                </a>
              </li>
            </ul>
          </div>

          {/* Campaign Sections */}
          <div>
            <h4 className="text-sm font-extrabold tracking-widest text-white uppercase mb-4">
              Sections
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#formation" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Tactical Pitch
                </a>
              </li>
              <li>
                <a href="#fixtures" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Match Schedule
                </a>
              </li>
              <li>
                <a href="#legacy" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Legacy Timeline
                </a>
              </li>
              <li>
                <a href="#fanzone" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Fan Vote & MOTM
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-slate-500 text-xs text-center md:text-left max-w-2xl leading-relaxed">
            <p className="mb-2">
              &copy; {new Date().getFullYear()} Portugal Fan Campaign. All rights reserved.
            </p>
            <p className="italic text-slate-500/80">
              Disclaimer: This is a fan-made concept website. It is not affiliated with FIFA, Cristiano Ronaldo, Al Nassr, or the Portuguese Football Federation. All images and official assets must be replaced only with properly licensed or provided materials.
            </p>
          </div>
          <div className="flex items-center space-x-1.5 text-xs text-slate-400">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-portugal-red fill-portugal-red animate-pulse" />
            <span>for the Seleção</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
