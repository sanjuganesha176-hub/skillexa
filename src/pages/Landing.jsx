import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <p className="inline-flex items-center rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">Smart career prep with a cleaner focus</p>
            <div>
              <h1 className="text-5xl font-semibold tracking-tight">SkillExa — career prep made simple</h1>
              <p className="mt-5 max-w-xl text-slate-400">Build coding skills, practice aptitude questions, and prepare for interviews with guided learning in one modern dashboard.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/signup" className="inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm hover:bg-cyan-400">Create account</Link>
              <Link to="/login" className="inline-flex items-center justify-center rounded-3xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 hover:bg-slate-800">Login</Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h2 className="text-xl font-semibold text-white">Track progress</h2>
                <p className="mt-3 text-slate-400">View your latest scores, streaks, and practice history in one place.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h2 className="text-xl font-semibold text-white">Practice faster</h2>
                <p className="mt-3 text-slate-400">Solve coding challenges and aptitude questions with guided explanations.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h2 className="text-xl font-semibold text-white">Interview ready</h2>
                <p className="mt-3 text-slate-400">Prepare for interviews with mock questions and resume tips.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h2 className="text-xl font-semibold text-white">Simple onboarding</h2>
                <p className="mt-3 text-slate-400">Sign up quickly and start practicing right away.</p>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl shadow-cyan-500/10">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Live preview</p>
            <div className="mt-6 space-y-5">
              <div className="rounded-3xl bg-slate-950/90 p-5">
                <p className="text-sm text-slate-400">Coding streak</p>
                <p className="mt-3 text-2xl font-semibold text-white">6 days</p>
              </div>
              <div className="rounded-3xl bg-slate-950/90 p-5">
                <p className="text-sm text-slate-400">Mock interview</p>
                <p className="mt-3 text-2xl font-semibold text-white">Tomorrow · 4PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
