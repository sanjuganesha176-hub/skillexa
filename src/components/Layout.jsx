import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function Layout({ theme, toggleTheme }) {
  return (
    <div className="min-h-screen flex bg-[#08101f] text-slate-100">
      <Sidebar />
      <div className="flex-1 min-h-screen pl-72">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main className="p-6 xl:px-10 xl:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
