import React from 'react'
import { Trophy, Users, Sparkles } from 'lucide-react'
import { leaderboard } from '../data/dummy'

export default function LeaderboardPage() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Leaderboard</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Top talent in SkillExa</h1>
          </div>
          <Trophy className="h-8 w-8 text-cyan-300" />
        </div>
        <p className="mt-5 text-slate-300">See the latest leaderboard rankings and compare your growth with peers across coding, aptitude, and interview readiness.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {leaderboard.map((user, index) => (
          <div key={user.name} className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-white">{user.name}</p>
                <p className="mt-1 text-sm text-slate-400">{user.role}</p>
              </div>
              <span className="rounded-3xl bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">{user.points} pts</span>
            </div>
            <div className="mt-5 flex items-center justify-between text-sm text-slate-400">
              <p>Rank: {user.rank}</p>
              <div className="inline-flex items-center gap-2 text-cyan-300">
                <Users className="h-4 w-4" />
                <span>Community champ</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Progress tip</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Close the gap</h2>
          </div>
          <Sparkles className="h-5 w-5 text-cyan-300" />
        </div>
        <p className="mt-4 text-slate-400">Review your weakest category weekly and run a focused session to jump ahead of the next top performer.</p>
      </div>
    </div>
  )
}
