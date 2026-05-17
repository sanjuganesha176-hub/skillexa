import React, { useState } from 'react'
import Button from './Button'

export default function CodeEditor() {
  const [code, setCode] = useState(`function solve(nums, target) {
  // Write your logic here
}`)
  const [output, setOutput] = useState('Ready to run your code...')

  function run() {
    setOutput('Executing tests...\n✅ 1/3 passed\n✅ 2/3 passed\n✅ 3/3 passed\nAll cases passed!')
  }

  function submit() {
    setOutput('Submission received! Your solution is being evaluated by AI mentors...')
  }

  return (
    <div className="space-y-4">
      <div className="glass rounded-3xl border border-white/10 p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Code Editor</p>
            <h2 className="mt-2 text-xl font-semibold text-white">Solve the challenge with confidence</h2>
          </div>
          <div className="rounded-2xl bg-slate-900/70 px-4 py-2 text-sm text-slate-300">JavaScript</div>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="mt-4 h-72 w-full rounded-3xl border border-white/10 bg-[#061228] p-4 font-mono text-sm text-slate-100 outline-none transition focus:border-cyan-400"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <div className="glass rounded-3xl border border-white/10 p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm tracking-[0.24em] text-slate-400">Test Cases</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Input / Output</h3>
            </div>
          </div>
          <div className="space-y-3 text-sm text-slate-200">
            <div className="rounded-3xl bg-[#0c172e] p-4">
              <p className="font-medium">Case 1</p>
              <p className="text-slate-400">nums = [2,7,11,15], target = 9</p>
              <p className="mt-2 text-cyan-300">Output: [0,1]</p>
            </div>
            <div className="rounded-3xl bg-[#0c172e] p-4">
              <p className="font-medium">Case 2</p>
              <p className="text-slate-400">nums = [3,2,4], target = 6</p>
              <p className="mt-2 text-cyan-300">Output: [1,2]</p>
            </div>
          </div>
        </div>

        <div className="glass rounded-3xl border border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Output Console</p>
              <p className="mt-2 text-lg font-semibold text-white">Live feedback</p>
            </div>
          </div>
          <pre className="mt-4 h-60 overflow-y-auto rounded-3xl bg-[#061228] p-4 text-sm leading-6 text-slate-200">{output}</pre>
          <div className="mt-4 flex gap-3">
            <Button onClick={run}>Run</Button>
            <Button onClick={submit}>Submit</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
