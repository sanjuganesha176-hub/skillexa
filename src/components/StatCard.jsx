import React from 'react'

export default function StatCard({ title, value, meta, icon }) {
  return (
    <div className="glass rounded-3xl border border-white/10 p-5 shadow-glow transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
        </div>
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-cyan-400 text-white shadow-lg">
          {icon}
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-400">{meta}</p>
    </div>
  )
}
