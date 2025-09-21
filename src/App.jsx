import React, { useState } from 'react'
import { UserProvider } from './contexts/UserContext'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import VideoAnalysis from './components/VideoAnalysis'
import SkillDrills from './components/SkillDrills'
import HazardSimulator from './components/HazardSimulator'
import RealWorldScenarios from './components/RealWorldScenarios'
import SubscriptionModal from './components/SubscriptionModal'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [showSubscription, setShowSubscription] = useState(false)

  const renderView = () => {
    switch (currentView) {
      case 'video-analysis':
        return <VideoAnalysis />
      case 'skill-drills':
        return <SkillDrills />
      case 'hazard-simulator':
        return <HazardSimulator />
      case 'real-world':
        return <RealWorldScenarios />
      default:
        return <Dashboard onNavigate={setCurrentView} />
    }
  }

  return (
    <UserProvider>
      <div className="min-h-screen bg-bg">
        <Header 
          onNavigate={setCurrentView}
          currentView={currentView}
          onShowSubscription={() => setShowSubscription(true)}
        />
        <main className="container mx-auto max-w-6xl px-4 py-lg">
          {renderView()}
        </main>
        {showSubscription && (
          <SubscriptionModal onClose={() => setShowSubscription(false)} />
        )}
      </div>
    </UserProvider>
  )
}

export default App