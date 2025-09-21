import React, { useState, useEffect } from 'react'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import Landing from './components/Landing'
import VideoAnalysis from './components/VideoAnalysis'
import SkillDrills from './components/SkillDrills'
import HazardSimulator from './components/HazardSimulator'
import ScenarioModules from './components/ScenarioModules'
import Subscription from './components/Subscription'

function AppContent() {
  const { user, isAuthenticated } = useAuth()
  const [currentView, setCurrentView] = useState('dashboard')

  if (!isAuthenticated) {
    return <Landing />
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />
      case 'video-analysis':
        return <VideoAnalysis />
      case 'skill-drills':
        return <SkillDrills />
      case 'hazard-simulator':
        return <HazardSimulator />
      case 'scenario-modules':
        return <ScenarioModules />
      case 'subscription':
        return <Subscription />
      default:
        return <Dashboard onNavigate={setCurrentView} />
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      <main className="pt-16">
        {renderView()}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}