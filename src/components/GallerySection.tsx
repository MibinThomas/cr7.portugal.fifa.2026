'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, X, Camera, Calendar } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  date: string;
  gradient: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "training",
    title: "Cidade do Futebol Training Session",
    category: "Preparation",
    date: "June 8, 2026",
    gradient: "from-portugal-green-dark via-navy-card to-navy-dark"
  },
  {
    id: "arrival",
    title: "Team Arrival at MetLife Stadium",
    category: "Matchday",
    date: "June 14, 2026",
    gradient: "from-portugal-red-dark via-navy-card to-navy-dark"
  },
  {
    id: "atmosphere",
    title: "Red & Green Sea: Fans Unite",
    category: "Atmosphere",
    date: "June 15, 2026",
    gradient: "from-portugal-gold-dark via-navy-card to-navy-dark"
  },
  {
    id: "focus",
    title: "Locker Room Preparation & Jersey 7",
    category: "Tactics",
    date: "June 15, 2026",
    gradient: "from-navy-light via-navy-card to-navy-dark"
  },
  {
    id: "celebration",
    title: "Warm-up Victory Celebrations",
    category: "Moments",
    date: "June 2, 2026",
    gradient: "from-portugal-red via-navy-card to-navy-dark"
  },
  {
    id: "press",
    title: "Press Conference: Ronaldo Speaks",
    category: "Press",
    date: "June 13, 2026",
    gradient: "from-portugal-green via-navy-card to-navy-dark"
  }
];

export default function GallerySection() {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-24 bg-navy-dark relative overflow-hidden">
      
      {/* Lights & Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-portugal-green/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-black tracking-[0.2em] text-portugal-green-light uppercase block mb-3">
            Media Library
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            Campaign{' '}
            <span className="text-transparent bg-gradient-to-r from-portugal-green-light to-portugal-gold bg-clip-text">
              Gallery
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-xs sm:text-sm font-medium mt-4 leading-relaxed">
            Take a visual dive into the training ground, stadium locker rooms, and fan activities surrounding the 2026 World Cup journey.
          </p>
        </div>

        {/* Masonry / Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setActiveItem(item)}
              className="group cursor-pointer rounded-2xl overflow-hidden glass-panel border border-white/5 aspect-[4/3] relative flex flex-col justify-end p-6 select-none"
            >
              {/* Dynamic Theme Gradient Backdrop representation */}
              <div className={`absolute inset-0 bg-gradient-to-tr ${item.gradient} opacity-80 group-hover:scale-105 transition-transform duration-500`} />
              
              {/* Pitch grid lines watermark */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />

              {/* Hover Zoom HUD */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                <div className="p-3 bg-white/10 rounded-full border border-white/25 text-white scale-90 group-hover:scale-100 transition-all duration-300">
                  <ZoomIn className="w-5 h-5 text-portugal-gold" />
                </div>
              </div>

              {/* Text info inside card */}
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-2">
                  <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-white/5 border border-white/10 text-slate-300">
                    {item.category}
                  </span>
                  <span className="text-[9px] font-bold text-slate-400 font-mono flex items-center space-x-1">
                    <Camera className="w-3 h-3 text-slate-500" />
                    <span>Photo</span>
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-black text-white uppercase tracking-tight group-hover:text-portugal-gold transition-colors truncate">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal overlay */}
        <AnimatePresence>
          {activeItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveItem(null)}
                className="fixed inset-0 bg-black/95 backdrop-blur-md"
              />

              {/* Panel Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', duration: 0.4 }}
                className="relative max-w-2xl w-full glass-panel border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10"
              >
                {/* Close button */}
                <button
                  onClick={() => setActiveItem(null)}
                  className="absolute top-4 right-4 p-2 bg-white/5 rounded-full border border-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Canvas Render preview */}
                <div className={`w-full aspect-[16/10] bg-gradient-to-tr ${activeItem.gradient} flex items-center justify-center border-b border-white/5 relative`}>
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
                  <Camera className="w-16 h-16 text-white/5 animate-pulse-slow" />
                  <span className="absolute bottom-4 left-4 text-[9px] font-black tracking-widest text-portugal-gold uppercase bg-navy-dark/80 px-3 py-1 rounded border border-white/10">
                    Preloaded Image Canvas Placeholder
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-black tracking-widest text-portugal-gold border border-portugal-gold/30 bg-portugal-gold/10 px-2.5 py-0.5 rounded-full uppercase">
                      {activeItem.category}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 font-mono flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      <span>{activeItem.date}</span>
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight">
                    {activeItem.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-2 leading-relaxed">
                    This canvas block holds dynamic sizing for premium campaign photos. During layout compilation, this module loads responsive asset layers supporting lazy caching and high-resolution rendering.
                  </p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
