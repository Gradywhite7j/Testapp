import { BentoDashboard } from "@/components/BentoDashboard";
import { BrainSyncOnboarding } from "@/components/BrainSyncOnboarding";
import { databaseSchema, techStack } from "@/lib/architecture";

export default function Home() {
  return (
    <main className="min-h-screen space-y-10 bg-slate-50 p-4 text-slate-950 dark:bg-slate-950 md:p-8">
      <BrainSyncOnboarding />
      <BentoDashboard />
      <section className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900 dark:text-white">
          <h2 className="text-2xl font-black">Recommended architecture</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">{techStack.map((item) => <li key={item}>• {item}</li>)}</ul>
        </div>
        <div className="rounded-[2rem] border bg-slate-950 p-6 text-white shadow-sm dark:border-white/10">
          <h2 className="text-2xl font-black">Core database schema</h2>
          <pre className="mt-4 overflow-auto whitespace-pre-wrap text-xs leading-6 text-cyan-100">{databaseSchema}</pre>
        </div>
      </section>
    </main>
  );
}
