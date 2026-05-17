import React from 'react'

export default function Leaderboard({data}){
  return (
    <div className="glass rounded-xl p-4">
      <h3 className="font-semibold mb-3">Leaderboard</h3>
      <ul className="space-y-2">
        {data.map((u, i)=> (
          <li key={u.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-cyan-400 flex items-center justify-center">{i+1}</div>
              <div>
                <div className="text-sm font-medium">{u.name}</div>
                <div className="text-xs text-gray-400">{u.points} pts</div>
              </div>
            </div>
            <div className="text-sm text-gray-300">{u.rank}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
