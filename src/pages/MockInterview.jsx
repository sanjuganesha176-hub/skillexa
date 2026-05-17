import React from 'react'
import { Camera, Clock3, MessageSquare, CheckCircle2 } from 'lucide-react'

export default function MockInterview() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Mock interview</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Practice with AI-guided interview simulations</h2>
          </div>
          <div className="rounded-3xl bg-cyan-500/10 px-4 py-3 text-sm text-cyan-300">Next session: Fri 7:00 PM</div>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-white/10 bg-[#091025]/90 p-6">
            <div className="flex items-center gap-3">
              <Camera className="h-5 w-5 text-cyan-300" />
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Live interview preview</p>
            </div>
            <div className="mt-6 h-72 rounded-[2rem] bg-[#061228] p-4">
              <div className="flex h-full flex-col justify-between rounded-[1.5rem] border border-white/5 bg-[#0b1326] p-5 text-slate-300">
                <div>
                  <p className="text-sm text-slate-400">Camera preview</p>
                  <div className="mt-8 h-52 rounded-3xl bg-gradient-to-br from-violet-700/20 to-cyan-400/10" />
                </div>
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Mic: on</span>
                  <span>Record: ready</span>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-[#091025]/90 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Confidence meter</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">85%</h3>
                </div>
                <div className="rounded-3xl bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">Strong</div>
              </div>
              <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#091025]/90 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Feedback</p>
              <div className="mt-5 space-y-4 text-slate-300">
                <div className="rounded-3xl bg-[#061228]/90 p-4">
                  <div className="flex items-center gap-3 text-slate-100">
                    <CheckCircle2 className="h-4 w-4 text-cyan-300" />
                    <span>Clear communication and structured answers.</span>
                  </div>
                </div>
                <div className="rounded-3xl bg-[#061228]/90 p-4">
                  <div className="flex items-center gap-3 text-slate-100">
                    <CheckCircle2 className="h-4 w-4 text-violet-400" />
                    <span>Better problem explanation for coding questions.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
        <div className="flex items-center justify-between">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Interview prompts</p>
          <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-200">Self-paced</span>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-[#091025]/90 p-5">Explain your approach to solving a graph traversal problem.</div>
          <div className="rounded-3xl bg-[#091025]/90 p-5">Describe how you would optimize a high-traffic application.</div>
          <div className="rounded-3xl bg-[#091025]/90 p-5">Walk me through a past project where you improved performance.</div>
          <div className="rounded-3xl bg-[#091025]/90 p-5">How do you stay current with new tech and interview trends?</div>
        </div>
      </div>
    </div>
  )
}
