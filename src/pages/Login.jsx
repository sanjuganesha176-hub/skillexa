import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  function submit(e) {
    e.preventDefault()
    navigate('/app')
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6 py-10">
        <div className="grid w-full gap-8 rounded-[2rem] border border-white/10 bg-[#091025]/95 p-10 shadow-xl sm:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Welcome back</p>
            <h1 className="text-4xl font-semibold">Log in and continue your learning streak</h1>
            <p className="text-slate-400">Access coding practice, mock interviews, analytics, and resume help in one place.</p>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
              <p>Secure login and instant access to your SkillExa workspace.</p>
            </div>
          </div>
          <form onSubmit={submit} className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-8">
            <h2 className="text-2xl font-semibold text-white">Login to SkillExa</h2>
            <p className="mt-2 text-sm text-slate-400">Enter your email and password to continue.</p>

            <label className="mt-6 block text-sm font-medium text-slate-300">Email</label>
            <input type="email" placeholder="hello@skill-exa.com" className="mt-3 w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-500" required />

            <label className="mt-5 block text-sm font-medium text-slate-300">Password</label>
            <input type="password" placeholder="Enter your password" className="mt-3 w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-500" required />

            <button type="submit" className="mt-8 w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400">Continue</button>
            <p className="mt-5 text-center text-sm text-slate-400">Don't have an account? <Link to="/signup" className="text-cyan-300 font-semibold">Create one</Link></p>
          </form>
        </div>
      </div>
    </div>
  )
}
