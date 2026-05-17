import React from 'react'
import { MessageCircle, Sparkles, Cpu } from 'lucide-react'

export default function AIChat() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">AI Mentor</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Interview coach & code assistant</h1>
          </div>
          <MessageCircle className="h-8 w-8 text-cyan-300" />
        </div>
        <p className="mt-5 text-slate-300">Ask your AI mentor for mock questions, coding hints, career advice, or resume feedback. It adapts to your learning style in real time.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Quick prompt</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Get starter questions</h2>
            </div>
            <Sparkles className="h-5 w-5 text-cyan-300" />
          </div>
          <div className="mt-6 space-y-4">
            <button className="w-full rounded-3xl bg-cyan-500 px-5 py-4 text-left text-white shadow-lg transition hover:bg-cyan-400">
              What are the top 5 system design topics for a software engineer?
            </button>
            <button className="w-full rounded-3xl bg-slate-900/80 px-5 py-4 text-left text-slate-200 transition hover:bg-slate-800">
              Help me optimize a React app for performance.
            </button>
          </div>
        </div>

        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">AI insights</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Focus areas</h2>
            </div>
            <Cpu className="h-5 w-5 text-cyan-300" />
          </div>
          <div className="mt-6 grid gap-4">
            <div className="rounded-3xl bg-[#091025]/90 p-5">
              <p className="font-semibold text-white">Behavioral prep</p>
              <p className="mt-2 text-sm text-slate-400">Practice answers for common product and leadership questions.</p>
            </div>
            <div className="rounded-3xl bg-[#091025]/90 p-5">
              <p className="font-semibold text-white">Coding rationale</p>
              <p className="mt-2 text-sm text-slate-400">Generate clean explanations for your algorithm choices.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
