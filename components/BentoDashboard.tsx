"use client";

import { motion } from "framer-motion";
import { BookOpen, BrainCircuit, ChevronLeft, Headphones, LayoutDashboard, Moon, Orbit, Play, Sparkles, Sun } from "lucide-react";
import { useState } from "react";

const cards = [
  { title: "Today’s AI Plan", span: "lg:col-span-2", icon: BrainCircuit, body: "3 micro-lessons, 12 flashcards, and one SAT algebra boss battle tuned to visual learning.", accent: "from-cyan-400 to-blue-500" },
  { title: "Podcast Recap", span: "", icon: Headphones, body: "Listen to a 4-minute summary of cellular respiration with analogies for age 15.", accent: "from-amber-300 to-pink-500" },
  { title: "Mind Map", span: "lg:row-span-2", icon: Orbit, body: "Photosynthesis connects to energy transfer, chlorophyll, and limiting factors.", accent: "from-fuchsia-400 to-violet-600" },
  { title: "Upload Course", span: "", icon: BookOpen, body: "Drop a syllabus or PDF. Brain Sync converts it into a mastery path in seconds.", accent: "from-emerald-300 to-teal-500" },
  { title: "Score Predictor", span: "lg:col-span-2", icon: Sparkles, body: "SAT Math: 690 → predicted 730 after targeted quadratics practice.", accent: "from-indigo-400 to-cyan-400" }
];

export function BentoDashboard() {
  const [dark, setDark] = useState(true);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <section className={dark ? "dark" : ""}>
      <div className="relative overflow-hidden rounded-[2rem] bg-slate-100 p-4 text-slate-950 dark:bg-slate-950 dark:text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,.25),transparent_30%),radial-gradient(circle_at_80%_40%,rgba(217,70,239,.2),transparent_30%)]" />
        <div className="relative flex min-h-[720px] gap-4">
          <motion.aside animate={{ width: collapsed ? 76 : 246 }} className="glass hidden shrink-0 rounded-[1.75rem] p-4 md:block">
            <button onClick={() => setCollapsed(!collapsed)} className="mb-8 rounded-2xl bg-slate-950 p-3 text-white dark:bg-white dark:text-slate-950"><ChevronLeft className={`h-4 w-4 transition ${collapsed ? "rotate-180" : ""}`} /></button>
            <nav className="space-y-3">
              {[LayoutDashboard, BrainCircuit, BookOpen, Headphones].map((Icon, index) => <div key={index} className="flex items-center gap-3 rounded-2xl p-3 hover:bg-white/40 dark:hover:bg-white/10"><Icon className="h-5 w-5 text-cyan-400" /> {!collapsed && <span className="font-semibold">{["Dashboard", "Brain Sync", "Courses", "Audio Lab"][index]}</span>}</div>)}
            </nav>
          </motion.aside>

          <main className="flex-1 space-y-5">
            <header className="glass flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] p-5">
              <div><p className="text-sm font-semibold text-cyan-500">Welcome back, Maya</p><h2 className="text-3xl font-black tracking-tight">Your adaptive command center</h2></div>
              <button onClick={() => setDark(!dark)} className="rounded-2xl border border-slate-200 bg-white/70 p-3 shadow-sm dark:border-white/10 dark:bg-white/10">{dark ? <Sun /> : <Moon />}</button>
            </header>

            <div className="grid auto-rows-[190px] gap-4 lg:grid-cols-4">
              {cards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.article key={card.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} whileHover={{ y: -6, scale: 1.01 }} className={`glass group relative overflow-hidden rounded-[1.75rem] p-5 ${card.span}`}>
                    <div className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${card.accent} opacity-25 blur-2xl transition group-hover:opacity-45`} />
                    <div className="relative flex h-full flex-col justify-between">
                      <div className="flex items-center justify-between"><Icon className="h-7 w-7 text-cyan-400" /><span className="rounded-full bg-white/60 px-3 py-1 text-xs font-bold dark:bg-white/10">AI tuned</span></div>
                      <div><h3 className="text-xl font-black">{card.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{card.body}</p></div>
                      <button className="w-fit rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white dark:bg-white dark:text-slate-950"><Play className="mr-2 inline h-3 w-3" />Launch</button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}
