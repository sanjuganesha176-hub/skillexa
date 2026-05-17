import React from 'react'
import { BookOpen, Clock3, Zap } from 'lucide-react'

const modules = [
  { title: 'Quantitative Aptitude', description: 'Number systems, ratios, and probability drills.', icon: BookOpen },
  { title: 'Logical Reasoning', description: 'Puzzles, series, and decision-making challenges.', icon: Zap },
  { title: 'Verbal Ability', description: 'Reading comprehension and sentence correction.', icon: BookOpen },
  { title: 'Time Management', description: 'Practice timed challenges for exam readiness.', icon: Clock3 }
]

export default function AptitudeTraining() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Aptitude training</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Sharpen your competitive edge</h2>
          </div>
          <div className="rounded-3xl bg-slate-900/80 px-4 py-3 text-sm text-slate-200">Live quizzes • adaptive practice</div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {modules.map((module) => (
            <div key={module.title} className="rounded-3xl border border-white/10 bg-[#091024]/90 p-5 transition hover:border-cyan-400/40 hover:bg-white/5">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-cyan-400 text-white shadow-lg">
                <module.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{module.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{module.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Assessment streak</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Daily challenge leaderboard</h2>
          </div>
          <span className="rounded-3xl bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">Strong</span>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-[#091024]/90 p-5">
            <p className="text-sm text-slate-400">Solved today</p>
            <p className="mt-3 text-3xl font-semibold text-white">8</p>
          </div>
          <div className="rounded-3xl bg-[#091024]/90 p-5">
            <p className="text-sm text-slate-400">Accuracy</p>
            <p className="mt-3 text-3xl font-semibold text-white">88%</p>
          </div>
          <div className="rounded-3xl bg-[#091024]/90 p-5">
            <p className="text-sm text-slate-400">Avg speed</p>
            <p className="mt-3 text-3xl font-semibold text-white">12m</p>
          </div>
        </div>
      </div>
    </div>
  )
}
