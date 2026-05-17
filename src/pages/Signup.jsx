import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Signup() {
  const navigate = useNavigate()
  function submit(e) {
    e.preventDefault()
    navigate('/app')
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6 py-10">
        <div className="grid w-full gap-8 rounded-[2rem] border border-white/10 bg-[#091025]/95 p-10 shadow-xl sm:grid-cols-[0.95fr_1.05fr]">
          <form onSubmit={submit} className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-8">
            <h2 className="text-2xl font-semibold text-white">Create an account</h2>
            <p className="mt-2 text-sm text-slate-400">Sign up and start preparing for your next interview.</p>

            <label className="mt-6 block text-sm font-medium text-slate-300">Full Name</label>
            <input type="text" placeholder="Jane Doe" className="mt-3 w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-500" required />

            <label className="mt-5 block text-sm font-medium text-slate-300">Email</label>
            <input type="email" placeholder="hello@skill-exa.com" className="mt-3 w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-500" required />

            <label className="mt-5 block text-sm font-medium text-slate-300">Password</label>
            <input type="password" placeholder="Create password" className="mt-3 w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-500" required />

            <button type="submit" className="mt-8 w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400">Create account</button>
            <p className="mt-5 text-center text-sm text-slate-400">Already have an account? <Link to="/login" className="text-cyan-300 font-semibold">Sign in</Link></p>
          </form>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-slate-300">
            <h2 className="text-2xl font-semibold text-white">Why SkillExa</h2>
            <ul className="mt-6 space-y-4 text-sm">
              <li>AI-assisted practice paths for coding and interviews.</li>
              <li>Quick analytics to track your progress.</li>
              <li>Resume and mock interview support in one app.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
