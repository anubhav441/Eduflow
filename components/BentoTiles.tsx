"use client";
import { motion } from 'framer-motion';
import { Trophy, TrendingUp } from 'lucide-react';

export function HeroTile() {
  return (
    <section className="col-span-1 md:col-span-2 lg:col-span-3 bg-white bg-grid border border-zinc-200 rounded-4xl p-8 md:p-12 relative overflow-hidden flex flex-col justify-center shadow-sm">
      <div className="absolute top-[-20%] right-[-10%] w-80 h-80 bg-indigo-100/50 blur-[100px] rounded-full" />
      <div className="relative z-10">
        <span className="text-indigo-600 font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Dashboard</span>
        <h1 className="text-4xl md:text-6xl font-black text-zinc-900 tracking-tight mb-4 leading-[1.1]">
          Ready to learn <br/><span className="text-indigo-600">something new?</span>
        </h1>
        <p className="text-zinc-500 max-w-sm leading-relaxed font-medium text-lg italic">
          "The beautiful thing about learning is that no one can take it away from you."
        </p>
      </div>
    </section>
  );
}

export function PerformanceTile() {
  return (
    <section className="col-span-1 bg-zinc-950 rounded-4xl p-8 text-white relative overflow-hidden shadow-2xl flex flex-col justify-between group">
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full" />
      <div className="flex justify-between items-start relative z-10">
        <div>
          <h2 className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-1 text-indigo-400">Personal Rank</h2>
          <p className="text-3xl font-black italic tracking-tighter">TOP 1%</p>
        </div>
        <Trophy className="w-5 h-5 text-yellow-500" />
      </div>

      <div className="flex justify-center items-center py-6 relative">
         <svg className="w-32 h-32 transform -rotate-90">
            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-zinc-900" />
            <motion.circle
              cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent"
              strokeDasharray="364.4"
              initial={{ strokeDashoffset: 364.4 }}
              animate={{ strokeDashoffset: 364.4 - (364.4 * 0.92) }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="text-indigo-500"
              strokeLinecap="round"
            />
         </svg>
         <div className="absolute flex flex-col items-center">
            <span className="text-2xl font-black">92</span>
            <span className="text-[10px] text-zinc-500 font-bold uppercase">IQ Score</span>
         </div>
      </div>

      <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800 flex items-center gap-3">
        <TrendingUp className="w-4 h-4 text-emerald-500" />
        <p className="text-xs font-bold">+12.4% progress this week</p>
      </div>
    </section>
  );
}