import React from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, CartesianGrid } from 'recharts'

export function SkillBarChart({ data }) {
  return (
    <div className="h-72 w-full rounded-3xl bg-[#0b1425] p-4 shadow-glow">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid stroke="#1e293b" strokeDasharray="4 4" />
          <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: 16, border: '1px solid rgba(148,163,184,0.16)' }} />
          <Bar dataKey="value" radius={[12, 12, 0, 0]} fill="#7c3aed" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SkillPieChart({ data }) {
  const colors = ['#7c3aed', '#06b6d4', '#0ea5e9', '#c084fc', '#22d3ee']
  return (
    <div className="h-72 w-full rounded-3xl bg-[#0b1425] p-4 shadow-glow">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={48} outerRadius={88} paddingAngle={4}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: 16, border: '1px solid rgba(148,163,184,0.16)' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default function Charts() {
  return null
}
