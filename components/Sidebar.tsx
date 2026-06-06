"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, BookOpen, BarChart3, Settings, LogOut } from 'lucide-react';

const menuItems = [
  { id: 'dash', icon: LayoutDashboard, label: 'Overview' },
  { id: 'courses', icon: BookOpen, label: 'My Learning' },
  { id: 'stats', icon: BarChart3, label: 'Analytics' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const [active, setActive] = useState('dash');

  return (
    <nav className="fixed bottom-0 left-0 w-full md:w-20 lg:w-72 md:h-screen bg-white/80 backdrop-blur-xl border-t md:border-r border-zinc-200 z-50 flex md:flex-col p-2 md:p-6 shadow-2xl md:shadow-none">
      <div className="hidden lg:flex items-center gap-3 px-2 mb-10">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
          <div className="w-5 h-5 bg-white rounded-sm rotate-45" />
        </div>
        <span className="font-black text-xl tracking-tighter text-zinc-900 uppercase">EduFlow</span>
      </div>

      <div className="flex md:flex-col items-center justify-around md:justify-start w-full gap-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className="relative p-3 lg:px-4 lg:py-3 flex items-center gap-4 w-fit md:w-full transition-all rounded-2xl group"
          >
            {active === item.id && (
              <motion.div layoutId="nav" className="absolute inset-0 bg-indigo-50 rounded-2xl" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
            )}
            <item.icon className={`relative z-10 w-5 h-5 ${active === item.id ? 'text-indigo-600' : 'text-zinc-400 group-hover:text-zinc-900'}`} />
            <span className={`hidden lg:block relative z-10 font-bold text-sm ${active === item.id ? 'text-zinc-900' : 'text-zinc-400'}`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>

      <div className="hidden md:flex mt-auto items-center gap-3 bg-zinc-50 p-4 rounded-3xl border border-zinc-100">
        <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">AR</div>
        <div className="hidden lg:block">
          <p className="text-sm font-bold text-zinc-900">Anubhav Raj</p>
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Pro Member</p>
        </div>
      </div>
    </nav>
  );
}