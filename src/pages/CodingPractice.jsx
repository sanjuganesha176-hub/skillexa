import React, { useState } from 'react'
import CodeEditor from '../components/CodeEditor'
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react'

const problemList = [
  { id: 1, title: 'Two Sum', diff: 'Easy', time: '5 min', tags: ['Array', 'HashMap'] },
  { id: 2, title: 'Product of Array Except Self', diff: 'Medium', time: '12 min', tags: ['Array', 'Prefix'] },
  { id: 3, title: 'Median of Two Sorted Arrays', diff: 'Hard', time: '20 min', tags: ['Divide & Conquer'] },
  { id: 4, title: 'Valid Parentheses', diff: 'Easy', time: '7 min', tags: ['Stack'] }
]

export default function CodingPractice() {
  const [selected, setSelected] = useState(problemList[0])

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.4fr]">
      <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Coding Practice</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Launch your problem-solving session</h2>
          </div>
          <div className="rounded-3xl bg-[#081725] px-4 py-2 text-sm text-slate-300">Live editor</div>
        </div>
        <div className="space-y-4">
          {problemList.map((problem) => (
            <button
              key={problem.id}
              onClick={() => setSelected(problem)}
              className={`w-full rounded-3xl border px-5 py-4 text-left transition ${selected.id === problem.id ? 'border-cyan-400/50 bg-cyan-500/10 text-white' : 'border-white/10 bg-[#091024]/90 text-slate-300 hover:border-cyan-400/30 hover:bg-white/5'}`}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold">{problem.title}</p>
                  <p className="mt-2 text-sm text-slate-400">{problem.tags.join(' • ')}</p>
                </div>
                <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">{problem.diff}</span>
              </div>
              <div className="mt-4 flex items-center gap-3 text-xs text-slate-400">
                <CheckCircle2 className="h-4 w-4 text-cyan-300" />
                <span>{problem.time} estimated</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Current challenge</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">{selected.title}</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-200">
              <Zap className="h-4 w-4 text-cyan-300" />
              {selected.diff}
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-[#091025]/90 p-5">
              <p className="text-sm text-slate-400">Time limit</p>
              <p className="mt-2 text-lg font-semibold text-white">45 min</p>
            </div>
            <div className="rounded-3xl bg-[#091025]/90 p-5">
              <p className="text-sm text-slate-400">Acceptance</p>
              <p className="mt-2 text-lg font-semibold text-white">82%</p>
            </div>
          </div>
          <div className="mt-6 rounded-3xl border border-white/10 bg-[#061228]/90 p-5 text-sm text-slate-300">
            <p className="font-medium text-white">Problem description</p>
            <p className="mt-3 leading-7">Solve the selected problem using efficient algorithms and produce the correct output for all provided test cases.</p>
          </div>
        </div>

        <CodeEditor />
      </div>
    </div>
  )
}
