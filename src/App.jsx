import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Router from './router'

export default function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const savedTheme = localStorage.getItem('skillexa-theme')
    const initialTheme = savedTheme || 'dark'
    setTheme(initialTheme)
    document.documentElement.classList.toggle('dark', initialTheme === 'dark')
  }, [])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    document.documentElement.classList.toggle('dark', nextTheme === 'dark')
    localStorage.setItem('skillexa-theme', nextTheme)
  }

  return (
    <Routes>
      <Route path="/*" element={<Router theme={theme} toggleTheme={toggleTheme} />} />
    </Routes>
  )
}
