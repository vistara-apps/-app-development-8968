import React, { useState } from 'react'
import { Play, Lock, CheckCircle, AlertTriangle, Navigation, Cloud } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function ScenarioModules() {
  const [selectedModule, setSelectedModule] = useState(null)
  const [moduleProgress, setModuleProgress] = useState({})
  const { user } = useAuth()
  const isPremium = user?.subscriptionTier === 'premium'

  const modules = [
    {
      id: 'highway-merging',
      title: 'Highway Merging Mastery',
      description: 'Master the art of safe highway merging in various traffic conditions',
      difficulty: 'Advanced',
      duration: '15 minutes',
      scenarios: 8,
      icon: '🛣️',
      skills: ['Speed matching', 'Gap assessment', 'Signal timing', 'Confidence building'],
      situations: [
        'Light traffic merge',
        'Heavy traffic merge', 
        'Construction zone merge',
        'Multi-lane highway merge'
      ]
    },
    {
      id: 'adverse-weather',
      title: 'Adverse Weather Driving',
      description: 'Navigate safely through rain, snow, fog, and other challenging conditions',
      difficulty: 'Expert',
      duration: '20 minutes',
      scenarios: 12,
      icon: '🌧️',
      skills: ['Visibility management', 'Traction control', 'Speed adjustment', 'Emergency stops'],
      situations: [
        'Heavy rain driving',
        'Fog navigation',
        'Snow and ice conditions',
        'Wind and storm driving'
      ]
    },
    {
      id: 'complex-intersections',
      title: 'Complex Intersection Navigation',
      description: 'Handle multi-lane intersections, roundabouts, and traffic light scenarios',
      difficulty: 'Intermediate',
      duration: '12 minutes',
      scenarios: 6,
      icon: '🚦',
      skills: ['Right-of-way rules', 'Multi-tasking', 'Decision making', 'Traffic flow'],
      situations: [
        'Multi-lane left turns',
        'Roundabout navigation',
        'Yield scenarios',
        'Traffic light timing'
      ]
    },
    {
      id: 'urban-challenges',
      title: 'Urban Driving Challenges',
      description: 'Navigate busy city streets with pedestrians, cyclists, and dense traffic',
      difficulty: 'Advanced',
      duration: '18 minutes',
      scenarios: 10,
      icon: '🏙️',
      skills: ['Pedestrian awareness', 'Cyclist interaction', 'Parking skills', 'Traffic density'],
      situations: [
        'Downtown navigation',
        'School zone driving',
        'Cyclist sharing roads',
        'Parallel parking challenges'
      ]
    },
    {
      id: 'emergency-situations',
      title: 'Emergency Response Scenarios',
      description: 'Learn proper responses to emergency vehicles, breakdowns, and accidents',
      difficulty: 'Expert',
      duration: '10 minutes',
      scenarios: 5,
      icon: '🚨',
      skills: ['Emergency awareness', 'Quick decision making', 'Lane positioning', 'Communication'],
      situations: [
        'Ambulance approach',
        'Vehicle breakdown response',
        'Accident scene navigation',
        'Road rage de-escalation'
      ]
    },
    {
      id: 'night-driving',
      title: 'Night Driving Mastery',
      description: 'Develop confidence and skills for safe nighttime driving',
      difficulty: 'Intermediate',
      duration: '14 minutes',
      scenarios: 7,
      icon: '🌙',
      skills: ['Vision adjustment', 'Headlight management', 'Depth perception', 'Fatigue awareness'],
      situations: [
        'Rural road driving',
        'City night navigation',
        'Oncoming headlight glare',
        'Wildlife awareness'
      ]
    }
  ]

  const startModule = (module) => {
    setSelectedModule(module)
    // Simulate progress tracking
    setModuleProgress({
      ...moduleProgress,
      [module.id]: { started: true, completed: false, progress: 0 }
    })
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700'
      case 'Intermediate': return 'bg-blue-100 text-blue-700'
      case 'Advanced': return 'bg-orange-100 text-orange-700'
      case 'Expert': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  if (!isPremium) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <div className="text-6xl mb-6">🔒</div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Premium Feature</h1>
          <p className="text-slate-600 mb-8">
            Real-World Scenario Modules are available with Premium subscription.
            Upgrade to access comprehensive training scenarios.
          </p>
          <button className="btn-primary">
            Upgrade to Premium
          </button>
        </div>
      </div>
    )
  }

  if (selectedModule) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <button
            onClick={() => setSelectedModule(null)}
            className="text-emerald-600 hover:text-emerald-700 mb-4"
          >
            ← Back to Modules
          </button>
          
          <div className="card">
            <div className="text-center">
              <div className="text-6xl mb-4">{selectedModule.icon}</div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{selectedModule.title}</h1>
              <p className="text-slate-600 mb-6">{selectedModule.description}</p>
              
              <div className="grid grid-cols-3 gap-4 mb-8 text-center">
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="font-semibold text-slate-900">Duration</div>
                  <div className="text-slate-600">{selectedModule.duration}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="font-semibold text-slate-900">Scenarios</div>
                  <div className="text-slate-600">{selectedModule.scenarios}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="font-semibold text-slate-900">Difficulty</div>
                  <div className={`inline-block px-2 py-1 rounded text-sm ${getDifficultyColor(selectedModule.difficulty)}`}>
                    {selectedModule.difficulty}
                  </div>
                </div>
              </div>

              <div className="bg-emerald-50 rounded-lg p-6 mb-8">
                <h3 className="font-semibold text-slate-900 mb-4">Training Situations</h3>
                <div className="grid grid-cols-2 gap-4">
                  {selectedModule.situations.map((situation, index) => (
                    <div key={index} className="flex items-center space-x-2 text-left">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="text-slate-700">{situation}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="btn-primary text-lg px-8 py-4">
                Start Training Module
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Real-World Scenario Modules</h1>
        <p className="text-slate-600">
          Master challenging real-world driving situations through interactive scenario-based training.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => {
          const progress = moduleProgress[module.id]
          
          return (
            <div key={module.id} className="card hover:shadow-lg transition-shadow">
              <div className="text-center mb-4">
                <div className="text-4xl mb-3">{module.icon}</div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{module.title}</h3>
                <p className="text-slate-600 text-sm mb-4">{module.description}</p>
                
                <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                  <span>{module.duration}</span>
                  <span>{module.scenarios} scenarios</span>
                  <span className={`px-2 py-1 rounded ${getDifficultyColor(module.difficulty)}`}>
                    {module.difficulty}
                  </span>
                </div>

                {progress?.started && (
                  <div className="mb-4">
                    <div className="bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress.progress}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {progress.completed ? 'Completed' : `${progress.progress}% Complete`}
                    </div>
                  </div>
                )}

                <div className="mb-4">
                  <h4 className="font-medium text-slate-900 mb-2 text-sm">Key Skills:</h4>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {module.skills.slice(0, 2).map((skill, index) => (
                      <span
                        key={index}
                        className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                    {module.skills.length > 2 && (
                      <span className="text-xs text-slate-500">
                        +{module.skills.length - 2} more
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => startModule(module)}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <Play className="w-4 h-4" />
                  <span>{progress?.completed ? 'Retry Module' : 'Start Module'}</span>
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Learning Path */}
      <div className="mt-12 bg-slate-100 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Recommended Learning Path</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl mb-2">🥉</div>
            <h4 className="font-medium text-slate-900 mb-2">Beginner</h4>
            <p className="text-sm text-slate-600">
              Start with Complex Intersections and Night Driving to build foundational skills
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🥈</div>
            <h4 className="font-medium text-slate-900 mb-2">Intermediate</h4>
            <p className="text-sm text-slate-600">
              Progress to Highway Merging and Urban Challenges for real-world experience
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🥇</div>
            <h4 className="font-medium text-slate-900 mb-2">Advanced</h4>
            <p className="text-sm text-slate-600">
              Master Adverse Weather and Emergency Situations for expert-level confidence
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}