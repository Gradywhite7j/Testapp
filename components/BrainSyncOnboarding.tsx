"use client";

import { motion } from "framer-motion";
import { Brain, Gamepad2, Headphones, PenLine, Sparkles, Trophy } from "lucide-react";
import { useMemo, useState } from "react";

const styles = [
  { id: "visual", label: "Visual Architect", icon: Sparkles, color: "from-fuchsia-500 to-cyan-400", prompt: "I remember best when I can see patterns, diagrams, and color-coded worlds." },
  { id: "auditory", label: "Audio Strategist", icon: Headphones, color: "from-amber-400 to-rose-500", prompt: "Explain it to me like a podcast and I will lock in." },
  { id: "reading", label: "Note Alchemist", icon: PenLine, color: "from-emerald-400 to-teal-500", prompt: "Give me crisp notes, definitions, and written challenges." },
  { id: "kinesthetic", label: "Quest Builder", icon: Gamepad2, color: "from-violet-500 to-indigo-500", prompt: "Let me drag, build, simulate, and learn by doing." }
];

export function BrainSyncOnboarding() {
  const [age, setAge] = useState(15);
  const [grade, setGrade] = useState("10th Grade");
  const [selected, setSelected] = useState("visual");
  const profile = useMemo(() => styles.find((style) => style.id === selected) ?? styles[0], [selected]);
  const Icon = profile.icon;

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-slate-950 px-6 py-8 text-white shadow-glow md:px-10">
      <div className="absolute -left-28 top-0 h-72 w-72 rounded-full bg-cyan-500/30 blur-3xl" />
      <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-fuchsia-500/25 blur-3xl" />
      <div className="relative grid gap-8 lg:grid-cols-[.95fr_1.05fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-cyan-100 backdrop-blur">
            <Brain className="h-4 w-4" /> Brain Sync onboarding
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tight md:text-6xl">Build your learning avatar.</h1>
            <p className="mt-4 max-w-xl text-base text-slate-300 md:text-lg">A cinematic quiz that calibrates explanations, tools, pacing, SAT prep, and dashboard widgets to the student behind the screen.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="glass rounded-3xl p-4">
              <span className="text-xs uppercase tracking-[.3em] text-slate-400">Age</span>
              <input value={age} onChange={(event) => setAge(Number(event.target.value))} type="range" min="8" max="22" className="mt-4 w-full accent-cyan-300" />
              <strong className="text-3xl">{age}</strong>
            </label>
            <label className="glass rounded-3xl p-4">
              <span className="text-xs uppercase tracking-[.3em] text-slate-400">Grade</span>
              <select value={grade} onChange={(event) => setGrade(event.target.value)} className="mt-4 w-full rounded-2xl border border-white/10 bg-white/10 p-3 outline-none">
                {["6th Grade", "7th Grade", "8th Grade", "9th Grade", "10th Grade", "11th Grade", "12th Grade", "College"].map((item) => <option className="text-slate-950" key={item}>{item}</option>)}
              </select>
            </label>
          </div>
        </motion.div>

        <div className="grid gap-4">
          {styles.map((style, index) => {
            const StyleIcon = style.icon;
            const active = selected === style.id;
            return (
              <motion.button key={style.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }} onClick={() => setSelected(style.id)} className={`group rounded-3xl border p-4 text-left transition ${active ? "border-white/40 bg-white/15" : "border-white/10 bg-white/5 hover:bg-white/10"}`}>
                <div className="flex items-center gap-4">
                  <div className={`rounded-2xl bg-gradient-to-br ${style.color} p-3 shadow-lg`}><StyleIcon className="h-6 w-6" /></div>
                  <div><h3 className="font-bold">{style.label}</h3><p className="text-sm text-slate-300">{style.prompt}</p></div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
      <motion.div layout className="relative mt-8 rounded-[2rem] border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4"><Icon className="h-8 w-8 text-cyan-200" /><div><p className="text-sm text-slate-300">Generated learner DNA</p><h2 className="text-2xl font-black">{profile.label} · {age} · {grade}</h2></div></div>
          <button className="rounded-2xl bg-white px-5 py-3 font-bold text-slate-950 shadow-lg transition hover:scale-105"><Trophy className="mr-2 inline h-4 w-4" /> Sync my brain</button>
        </div>
      </motion.div>
    </section>
  );
}
