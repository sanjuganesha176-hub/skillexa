import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Coding from './pages/CodingPractice'
import Aptitude from './pages/AptitudeTraining'
import Competitive from './pages/CompetitiveExam'
import MockInterview from './pages/MockInterview'
import Analytics from './pages/Analytics'
import Profile from './pages/Profile'
import LeaderboardPage from './pages/LeaderboardPage'
import AIChat from './pages/AIChat'
import ResumeBuilder from './pages/ResumeBuilder'
import Layout from './components/Layout'

export default function Router({ theme, toggleTheme }) {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/app" element={<Layout theme={theme} toggleTheme={toggleTheme} />}>
        <Route index element={<Dashboard />} />
        <Route path="coding" element={<Coding />} />
        <Route path="aptitude" element={<Aptitude />} />
        <Route path="competitive" element={<Competitive />} />
        <Route path="mock" element={<MockInterview />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="chat" element={<AIChat />} />
        <Route path="resume" element={<ResumeBuilder />} />
        <Route path="leaderboard" element={<LeaderboardPage />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  )
}
