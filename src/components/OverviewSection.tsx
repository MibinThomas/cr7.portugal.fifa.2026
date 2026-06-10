'use client';

import { motion } from 'framer-motion';
import { Globe, Award, Users, TrendingUp } from 'lucide-react';
import StatsCard from './StatsCard';

export default function OverviewSection() {
  return (
    <section id="overview" className="py-24 bg-navy-dark relative overflow-hidden">
      {/* Lights & Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-portugal-red/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs font-black tracking-[0.2em] text-portugal-red-light uppercase block mb-3">
                Overview & Campaign Goals
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-6 uppercase">
                A Nation's Legacy, <br className="hidden sm:inline" />
                <span className="text-transparent bg-gradient-to-r from-portugal-gold to-portugal-green-light bg-clip-text">
                  A Team's Ambition
                </span>
              </h2>
            </motion.div>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-slate-300 text-sm sm:text-base leading-relaxed"
            >
              Known as the Seleção das Quinas, the Portuguese National Football Team stands as a beacon of determination and tactical mastery. In 2026, we embark on the ultimate quest to conquer the world stage, blending legendary wisdom with explosive youth.
            </motion.p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <StatsCard
              title="World Cups"
              value={8}
              suffix=""
              icon={Globe}
              description="Historical appearances on the global stage, with 3rd place in 1966 as our record high."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <StatsCard
              title="UEFA Titles"
              value={2}
              suffix=""
              icon={Award}
              description="Euro 2016 champions and the inaugural UEFA Nations League winners in 2019."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <StatsCard
              title="Squad Size"
              value={26}
              suffix=""
              icon={Users}
              description="Lethal positions ready to battle under the Portuguese banner in North America."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <StatsCard
              title="FIFA Rank"
              value={6}
              suffix="th"
              icon={TrendingUp}
              description="Ranked among the top football nations in the world according to global standing."
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
