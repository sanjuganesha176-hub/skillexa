import React from 'react'
import GradientCard from './GradientCard'

export default function ProgressCard({title, value, progress}){
  return (
    <GradientCard className="w-full">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-gray-400">{title}</div>
          <div className="text-2xl font-bold">{value}</div>
        </div>
        <div className="w-36 bg-white/5 rounded-full h-3 self-center">
          <div className="bg-gradient-to-r from-purple-600 to-cyan-400 h-3 rounded-full" style={{width: `${progress}%`}} />
        </div>
      </div>
    </GradientCard>
  )
}
