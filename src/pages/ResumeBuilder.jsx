import React from 'react'
import { FileText, Award, Layers } from 'lucide-react'

export default function ResumeBuilder() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Resume builder</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Create a job-winning profile</h1>
          </div>
          <FileText className="h-8 w-8 text-cyan-300" />
        </div>
        <p className="mt-5 text-slate-300">Build, optimize, and export a resume tailored for tech recruiters with automated bullets, skill summaries, and ATS-friendly formatting.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <Award className="h-6 w-6 text-cyan-300" />
          <h2 className="mt-4 text-xl font-semibold text-white">Highlight achievements</h2>
          <p className="mt-3 text-slate-400">Turn project outcomes into recruiter-ready highlights powered by skill-based prompts.</p>
        </div>
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <Layers className="h-6 w-6 text-cyan-300" />
          <h2 className="mt-4 text-xl font-semibold text-white">Structure sections</h2>
          <p className="mt-3 text-slate-400">Choose from templates for internships, full-time engineering roles, and career switches.</p>
        </div>
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Export</p>
          <h2 className="mt-4 text-xl font-semibold text-white">One-click PDF ready</h2>
          <p className="mt-3 text-slate-400">Generate polished resumes that maintain design consistency across all devices.</p>
        </div>
      </div>
    </div>
  )
}
