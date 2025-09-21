import React from 'react'
import { 
  Upload, 
  Brain, 
  Target, 
  Car, 
  TrendingUp, 
  Award, 
  Clock, 
  BarChart3,
  ArrowRight,
  Lock
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Dashboard({ onNavigate }) {
  const { user } = useAuth()
  const isPremium = user?.subscriptionTier === 'premium'
  const progress = user?.progressData || {}

  const features = [
    {
      id: 'video-analysis',
      title: 'Video Analysis & Feedback',
      description: 'Upload driving videos for AI-powered analysis and personalized feedback',
      icon: Upload,
      color: 'bg-blue-500',
      premium: false,
      stats: `${progress.videoAnalyses || 0} analyses completed`
    },
    {
      id: 'skill-drills',
      title: 'AI-Powered Skill Drills',
      description: 'Interactive drills for parking, merging, and lane changes with instant feedback',
      icon: Brain,
      color: 'bg-emerald-500',
      premium: false,
      stats: `${progress.drillsCompleted || 0} drills completed`
    },
    {
      id: 'hazard-simulator',
      title: 'Hazard Perception Simulators',
      description: 'Train your situational awareness in immersive simulated environments',
      icon: Target,
      color: 'bg-amber-500',
      premium: true,
      stats: `${progress.simulatorSessions || 0} sessions completed`
    },
    {
      id: 'scenario-modules',
      title: 'Real-World Scenario Modules',
      description: 'Practice complex situations like highway merging and adverse weather',
      icon: Car,
      color: 'bg-purple-500',
      premium: true,
      stats: 'Advanced training scenarios'
    }
  ]

  const stats = [
    {
      label: 'Total Score',
      value: progress.totalScore || 0,
      icon: Award,
      color: 'text-emerald-600'
    },
    {
      label: 'Training Hours',
      value: Math.floor((progress.drillsCompleted || 0) * 0.5 + (progress.simulatorSessions || 0) * 0.75),
      icon: Clock,
      color: 'text-blue-600'
    },
    {
      label: 'Improvement Rate',
      value: `${Math.min(95, 65 + (progress.drillsCompleted || 0) * 2)}%`,
      icon: TrendingUp,
      color: 'text-purple-600'
    },
    {
      label: 'Activities Completed',
      value: (progress.videoAnalyses || 0) + (progress.drillsCompleted || 0) + (progress.simulatorSessions || 0),
      icon: BarChart3,
      color: 'text-amber-600'
    }
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Welcome back, {user?.name || 'Driver'}!
        </h1>
        <p className="text-slate-600">
          Continue your journey to becoming a master driver with AI-powered training.
        </p>
      </div>

      {/* Subscription Status */}
      {!isPremium && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-amber-800 mb-1">
                Upgrade to Premium
              </h3>
              <p className="text-amber-700">
                Unlock hazard simulators, advanced scenarios, and premium features for just $30/month
              </p>
            </div>
            <button
              onClick={() => onNavigate('subscription')}
              className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Upgrade Now
            </button>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon
          const isLocked = feature.premium && !isPremium
          
          return (
            <div
              key={feature.id}
              className={`relative bg-white rounded-lg shadow-card p-6 transition-all duration-200 ${
                isLocked 
                  ? 'opacity-75 cursor-not-allowed' 
                  : 'hover:shadow-lg cursor-pointer'
              }`}
              onClick={() => !isLocked && onNavigate(feature.id)}
            >
              {isLocked && (
                <div className="absolute top-4 right-4">
                  <Lock className="w-5 h-5 text-slate-400" />
                </div>
              )}
              
              <div className="flex items-start space-x-4">
                <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    {feature.premium && (
                      <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded">
                        PRO
                      </span>
                    )}
                  </div>
                  
                  <p className="text-slate-600 mb-4">
                    {feature.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">
                      {feature.stats}
                    </span>
                    
                    {!isLocked && (
                      <ArrowRight className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-slate-100 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button
            onClick={() => onNavigate('video-analysis')}
            className="btn-primary text-sm"
          >
            Upload Video
          </button>
          <button
            onClick={() => onNavigate('skill-drills')}
            className="btn-secondary text-sm"
          >
            Start Drill
          </button>
          {isPremium && (
            <button
              onClick={() => onNavigate('hazard-simulator')}
              className="btn-secondary text-sm"
            >
              Launch Simulator
            </button>
          )}
        </div>
      </div>
    </div>
  )
}