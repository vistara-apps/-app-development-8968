import React from 'react'
import { Car, User, LogOut, Settings } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Header({ currentView, onNavigate }) {
  const { user, logout } = useAuth()

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Car },
    { id: 'video-analysis', label: 'Video Analysis', icon: User },
    { id: 'skill-drills', label: 'Skill Drills', icon: Settings },
    { id: 'hazard-simulator', label: 'Hazard Simulator', icon: Car, premium: true },
    { id: 'scenario-modules', label: 'Scenarios', icon: Settings, premium: true },
  ]

  const isPremium = user?.subscriptionTier === 'premium'

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Car className="w-8 h-8 text-emerald-500" />
              <span className="text-xl font-bold text-slate-900">DrivePro AI</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = currentView === item.id
                const isDisabled = item.premium && !isPremium
                
                return (
                  <button
                    key={item.id}
                    onClick={() => !isDisabled && onNavigate(item.id)}
                    disabled={isDisabled}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-100 text-emerald-700'
                        : isDisabled
                        ? 'text-slate-400 cursor-not-allowed'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                    {item.premium && !isPremium && (
                      <span className="text-xs bg-amber-100 text-amber-700 px-1 rounded">PRO</span>
                    )}
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('subscription')}
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                isPremium
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-amber-100 text-amber-700'
              }`}
            >
              {isPremium ? 'Premium' : 'Basic'}
            </button>
            
            <div className="flex items-center space-x-2 text-sm text-slate-600">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">{user?.email}</span>
            </div>
            
            <button
              onClick={logout}
              className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}