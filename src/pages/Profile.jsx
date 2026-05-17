import React from 'react'
import { Pencil, ShieldCheck, BookOpen, Sparkles } from 'lucide-react'

export default function Profile() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-[2rem] bg-gradient-to-br from-violet-600 to-cyan-400 text-3xl font-bold text-black shadow-glow">G</div>
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Profile settings</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Ganesh Kumar</h2>
              <p className="mt-2 text-slate-400">Full Stack Developer focused on premium career readiness.</p>
            </div>
          </div>
          <button className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110">
            <Pencil className="h-4 w-4" /> Edit profile
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Account</p>
          <div className="mt-6 space-y-4 text-slate-300">
            <div className="rounded-3xl bg-[#091025]/90 p-4">Email: ganesh@example.com</div>
            <div className="rounded-3xl bg-[#091025]/90 p-4">Role: Student</div>
            <div className="rounded-3xl bg-[#091025]/90 p-4">Member since: 2025</div>
          </div>
        </div>
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Security</p>
          <div className="mt-6 space-y-4 text-slate-300">
            <div className="rounded-3xl bg-[#091025]/90 p-4">Password: ••••••••</div>
            <div className="rounded-3xl bg-[#091025]/90 p-4">Two-factor authentication enabled</div>
          </div>
        </div>
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Achievements</p>
          <div className="mt-6 space-y-4 text-slate-300">
            <div className="rounded-3xl bg-[#091025]/90 p-4">Completed 28 coding modules</div>
            <div className="rounded-3xl bg-[#091025]/90 p-4">Hosted 6 mock interviews</div>
            <div className="rounded-3xl bg-[#091025]/90 p-4">Resume score 87%</div>
          </div>
        </div>
      </div>
    </div>
  )
}
