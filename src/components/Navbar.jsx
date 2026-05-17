import React from 'react'
import { Moon, Sun } from 'lucide-react'

export default function Navbar({ theme, toggleTheme }) {
  return (
    <div className="flex flex-col gap-4 border-b border-slate-200/30 bg-white/95 px-6 py-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">SkillExa Dashboard</h1>
        <p className="text-sm text-slate-600">Simple prep for coding, aptitude, and interviews.</p>
      </div>
      <button onClick={toggleTheme} className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-900 transition hover:bg-slate-100">
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>
    </div>
  )
}
