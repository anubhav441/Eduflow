"use client";
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';

export default function CourseCard({ course, index }: { course: any; index: number }) {
  const Icon = (Icons as any)[course.icon_name] || Icons.Book;

  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-white p-7 rounded-[2.5rem] border border-zinc-200 shadow-sm hover:shadow-xl transition-all cursor-pointer group relative flex flex-col justify-between min-h-[260px]"
    >
      <ArrowUpRight className="absolute top-6 right-6 w-5 h-5 text-zinc-300 group-hover:text-indigo-600 transition-all" />
      <div>
        <div className="w-14 h-14 rounded-2xl bg-zinc-50 flex items-center justify-center mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-all">
          <Icon className="w-7 h-7" />
        </div>
        <h3 className="text-zinc-900 font-black text-xl leading-tight mb-2 pr-4">{course.title}</h3>
        <p className="text-zinc-400 text-[10px] font-black uppercase tracking-widest">Active Cohort</p>
      </div>
      
      <div className="pt-8">
        <div className="flex justify-between items-center text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-3">
          <span>Progress</span>
          <span className="text-zinc-900">{course.progress}%</span>
        </div>
        <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${course.progress}%` }} transition={{ duration: 1.5, delay: 0.6 }} className="h-full bg-indigo-600 rounded-full" />
        </div>
      </div>
    </motion.article>
  );
}