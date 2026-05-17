import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Code2, Calculator, ShieldCheck, Mic, PieChart, MessageSquare, FileText, Trophy, User } from 'lucide-react'

const items = [
  { to: '/app', label: 'Dashboard', icon: Home },
  { to: '/app/coding', label: 'Coding Practice', icon: Code2 },
  { to: '/app/aptitude', label: 'Aptitude', icon: Calculator },
  { to: '/app/competitive', label: 'Competitive Prep', icon: ShieldCheck },
  { to: '/app/mock', label: 'Mock Interview', icon: Mic },
  { to: '/app/analytics', label: 'Analytics', icon: PieChart },
  { to: '/app/chat', label: 'AI Chat', icon: MessageSquare },
  { to: '/app/resume', label: 'Resume Builder', icon: FileText },
  { to: '/app/leaderboard', label: 'Leaderboard', icon: Trophy },
  { to: '/app/profile', label: 'Profile', icon: User }
]

export default function Sidebar() {
  return (
    <aside className="w-64 fixed inset-y-0 left-0 border-r border-slate-200/10 bg-slate-100/90 px-4 py-6">
      <div className="mb-8">
        <div className="text-lg font-semibold text-slate-900">SkillExa</div>
        <div className="text-xs text-slate-500 uppercase tracking-[0.24em]">Career Prep</div>
      </div>

      <nav className="flex flex-col gap-2">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive ? 'bg-slate-200 text-slate-900' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
