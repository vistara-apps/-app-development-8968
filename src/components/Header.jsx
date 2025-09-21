import React from 'react'
import { Car, Menu, X, Crown } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const Header = ({ onNavigate, currentView, onShowSubscription }) => {
  const { user } = useUser()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'video-analysis', label: 'Video Analysis', icon: '🎥' },
    { id: 'skill-drills', label: 'Skill Drills', icon: '🎯' },
    { id: 'hazard-simulator', label: 'Hazard Simulator', icon: '⚠️' },
    { id: 'real-world', label: 'Real World', icon: '🌍' },
  ]

  return (
    <header className="bg-surface shadow-card border-b border-gray-200">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-accent" />
            <h1 className="text-2xl font-bold text-primary">DrivePro AI</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentView === item.id
                    ? 'bg-accent text-white'
                    : 'text-primary hover:bg-gray-100'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* User Info & Subscription */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={onShowSubscription}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                user.subscriptionTier === 'premium'
                  ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {user.subscriptionTier === 'premium' && <Crown className="h-4 w-4" />}
              <span className="capitalize">{user.subscriptionTier}</span>
            </button>
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-semibold">
              {user.email[0].toUpperCase()}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-primary hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    currentView === item.id
                      ? 'bg-accent text-white'
                      : 'text-primary hover:bg-gray-100'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
              <button
                onClick={() => {
                  onShowSubscription()
                  setMobileMenuOpen(false)
                }}
                className="w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium text-primary hover:bg-gray-100"
              >
                <Crown className="h-4 w-4" />
                <span>Subscription ({user.subscriptionTier})</span>
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header