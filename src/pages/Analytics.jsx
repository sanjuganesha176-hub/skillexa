import React from 'react'
import { SkillBarChart, SkillPieChart } from '../components/Charts'
import { weeklyProgress, skillDistribution, examReadiness } from '../data/dummy'

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Performance analytics</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Measure your readiness across every skill</h2>
          </div>
          <div className="rounded-3xl bg-slate-900/80 px-4 py-3 text-sm text-slate-200">Updated live</div>
        </div>
        <div className="mt-8"><SkillBarChart data={weeklyProgress} /></div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Accuracy</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Exam readiness score</h2>
            </div>
            <div className="rounded-3xl bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">89%</div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {examReadiness.map((item) => (
              <div key={item.label} className="rounded-3xl bg-[#091025]/90 p-5">
                <p className="text-sm text-slate-400">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Skill distribution</p>
          <div className="mt-6"><SkillPieChart data={skillDistribution} /></div>
        </div>
      </div>
    </div>
  )
}
