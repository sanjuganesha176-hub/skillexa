import React from 'react'
import { BookOpen, Award, CalendarDays, Layers } from 'lucide-react'

const exams = [
  { title: 'Aptitude Mastery', subtitle: '30 questions • 45 min', icon: BookOpen },
  { title: 'Full-Length Mock', subtitle: '90 questions • 120 min', icon: Award },
  { title: 'Coding Marathon', subtitle: '5 problems • 90 min', icon: Layers }
]

export default function CompetitiveExam() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Competitive preparation</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Prepare for exam season with targeted modules</h2>
          </div>
          <div className="rounded-3xl bg-slate-900/80 px-4 py-3 text-sm text-slate-200">Exam readiness score 82%</div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {exams.map((exam) => (
            <div key={exam.title} className="rounded-3xl border border-white/10 bg-[#091025]/90 p-5 transition hover:border-cyan-400/40 hover:bg-white/5">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-cyan-400 text-white shadow-lg">
                <exam.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{exam.title}</h3>
              <p className="mt-3 text-sm text-slate-400">{exam.subtitle}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Exam streak</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Weekly challenge streak</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-[#091024]/90 p-5">
              <p className="font-semibold text-white">Timed practice</p>
              <p className="mt-2 text-sm text-slate-400">Build speed and accuracy with daily sessions.</p>
            </div>
            <div className="rounded-3xl bg-[#091024]/90 p-5">
              <p className="font-semibold text-white">Top topics</p>
              <p className="mt-2 text-sm text-slate-400">Quantitative reasoning, logical puzzles and data interpretation.</p>
            </div>
          </div>
        </div>
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Focus plan</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Next 3 days plan</h2>
          <ol className="mt-6 space-y-4 text-slate-300">
            <li className="rounded-3xl bg-[#091024]/90 p-5">Day 1: Aptitude mocks + error review</li>
            <li className="rounded-3xl bg-[#091024]/90 p-5">Day 2: Coding challenge set + editorial</li>
            <li className="rounded-3xl bg-[#091024]/90 p-5">Day 3: Mock exam and performance recap</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
