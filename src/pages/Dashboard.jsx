import React from 'react'
import { Activity, Code2, Calculator, ShieldCheck, Trophy, Sparkles } from 'lucide-react'
import StatCard from '../components/StatCard'
import Leaderboard from '../components/Leaderboard'
import { SkillBarChart, SkillPieChart } from '../components/Charts'
import { leaderboard, dashboardStats, weeklyProgress, skillDistribution, upcomingExams } from '../data/dummy'

const iconMap = {
  code: <Code2 className="h-6 w-6" />,
  calculator: <Calculator className="h-6 w-6" />,
  shield: <ShieldCheck className="h-6 w-6" />,
  activity: <Activity className="h-6 w-6" />
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
          {dashboardStats.map((stat) => (
            <StatCard key={stat.title} title={stat.title} value={stat.value} meta={stat.meta} icon={iconMap[stat.icon]} />
          ))}
        </div>
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Daily streak</p>
              <p className="mt-2 text-3xl font-semibold text-white">7 days</p>
            </div>
            <div className="rounded-3xl bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">On track</div>
          </div>
          <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/5">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
          </div>
          <div className="mt-5 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
            <span>Next mock interview: Thu 5:00PM</span>
            <span>Aptitude streak: 14 days</span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Weekly performance</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Progress overview</h2>
            </div>
            <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-200">Updated 2m ago</span>
          </div>
          <div className="mt-6"><SkillBarChart data={weeklyProgress} /></div>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Skill focus</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Subject distribution</h2>
              </div>
              <Sparkles className="h-5 w-5 text-cyan-300" />
            </div>
            <div className="mt-6"><SkillPieChart data={skillDistribution} /></div>
          </div>
          <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Upcoming exams</p>
            <div className="mt-6 space-y-4">
              {upcomingExams.map((exam) => (
                <div key={exam.title} className="rounded-3xl bg-[#091025]/90 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">{exam.title}</p>
                      <p className="mt-1 text-sm text-slate-400">{exam.time}</p>
                    </div>
                    <span className="rounded-2xl bg-violet-600/10 px-3 py-2 text-xs text-violet-300">{exam.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_0.7fr]">
        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Coding progress</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Problem mastery</h2>
            </div>
            <Code2 className="h-5 w-5 text-cyan-300" />
          </div>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-[#091024]/90 p-5">
              <div className="flex items-center justify-between">
                <p className="font-medium text-white">DSA Challenges</p>
                <span className="text-sm text-slate-400">76% complete</span>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
              </div>
            </div>
            <div className="rounded-3xl bg-[#091024]/90 p-5">
              <div className="flex items-center justify-between">
                <p className="font-medium text-white">Aptitude Sessions</p>
                <span className="text-sm text-slate-400">63% complete</span>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-3xl border border-white/10 p-6 shadow-glow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Leaderboard</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Top performers</h2>
            </div>
            <Trophy className="h-5 w-5 text-cyan-300" />
          </div>
          <div className="mt-6 space-y-4">
            {leaderboard.slice(0, 3).map((profile) => (
              <div key={profile.name} className="rounded-3xl bg-[#091024]/90 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{profile.name}</p>
                    <p className="text-sm text-slate-400">{profile.role}</p>
                  </div>
                  <p className="text-sm text-cyan-300">{profile.points} pts</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
