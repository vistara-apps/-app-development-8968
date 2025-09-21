import React, { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw, AlertTriangle, Clock, Target, Zap } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function HazardSimulator() {
  const [selectedScenario, setSelectedScenario] = useState(null)
  const [simulatorActive, setSimulatorActive] = useState(false)
  const [currentHazard, setCurrentHazard] = useState(null)
  const [reactionTime, setReactionTime] = useState(null)
  const [score, setScore] = useState(0)
  const [hazardCount, setHazardCount] = useState(0)
  const [gameTime, setGameTime] = useState(0)
  const { user, updateProgress } = useAuth()
  const isPremium = user?.subscriptionTier === 'premium'

  const scenarios = [
    {
      id: 'city-driving',
      title: 'City Driving Hazards',
      description: 'Navigate busy city streets with pedestrians, cyclists, and unexpected obstacles',
      difficulty: 'Intermediate',
      duration: '5 minutes',
      hazards: ['Pedestrian crossing', 'Cyclist merge', 'Sudden braking', 'Car door opening'],
      image: '🏙️'
    },
    {
      id: 'highway-driving',
      title: 'Highway Challenges',
      description: 'High-speed scenarios with merging traffic and weather conditions',
      difficulty: 'Advanced',
      duration: '7 minutes',
      hazards: ['Lane blocker', 'Aggressive driver', 'Debris on road', 'Emergency vehicle'],
      image: '🛣️'
    },
    {
      id: 'residential',
      title: 'Residential Areas',
      description: 'School zones, children playing, and neighborhood-specific hazards',
      difficulty: 'Beginner',
      duration: '4 minutes',
      hazards: ['Child chasing ball', 'Parked car backing', 'Pet running', 'Ice cream truck'],
      image: '🏘️'
    },
    {
      id: 'weather-conditions',
      title: 'Adverse Weather',
      description: 'Rain, fog, and low visibility driving scenarios',
      difficulty: 'Advanced',
      duration: '6 minutes',
      hazards: ['Hydroplaning risk', 'Reduced visibility', 'Slippery surfaces', 'Wind gusts'],
      image: '🌧️'
    }
  ]

  const hazardTypes = [
    'Pedestrian suddenly appears',
    'Vehicle ahead brakes hard',
    'Cyclist swerves into lane',
    'Debris falls from truck',
    'Animal crosses road',
    'Emergency vehicle approaching',
    'Car door opens suddenly',
    'Child runs into street'
  ]

  useEffect(() => {
    let interval
    if (simulatorActive) {
      interval = setInterval(() => {
        setGameTime(prev => prev + 0.1)
        
        // Random hazard generation
        if (Math.random() < 0.02 && !currentHazard) {
          triggerHazard()
        }
      }, 100)
    }
    
    return () => clearInterval(interval)
  }, [simulatorActive, currentHazard])

  const triggerHazard = () => {
    const hazard = {
      type: hazardTypes[Math.floor(Math.random() * hazardTypes.length)],
      startTime: Date.now(),
      position: Math.random() > 0.5 ? 'left' : 'right'
    }
    setCurrentHazard(hazard)
    setHazardCount(prev => prev + 1)
    
    // Auto-clear hazard if not responded to
    setTimeout(() => {
      if (currentHazard && currentHazard.startTime === hazard.startTime) {
        setCurrentHazard(null)
        // Penalty for missed hazard
        setScore(prev => Math.max(0, prev - 10))
      }
    }, 3000)
  }

  const respondToHazard = () => {
    if (currentHazard) {
      const reaction = Date.now() - currentHazard.startTime
      setReactionTime(reaction)
      
      // Score based on reaction time
      let points = 50
      if (reaction < 800) points = 100
      else if (reaction < 1200) points = 80
      else if (reaction < 1800) points = 60
      
      setScore(prev => prev + points)
      setCurrentHazard(null)
    }
  }

  const startSimulator = (scenario) => {
    setSelectedScenario(scenario)
    setSimulatorActive(true)
    setScore(0)
    setHazardCount(0)
    setGameTime(0)
    setCurrentHazard(null)
    setReactionTime(null)
  }

  const stopSimulator = () => {
    setSimulatorActive(false)
    setCurrentHazard(null)
    
    // Update progress
    updateProgress({ 
      simulatorSessions: Date.now(),
      totalScore: score 
    })
  }

  const resetSimulator = () => {
    setSelectedScenario(null)
    setSimulatorActive(false)
    setScore(0)
    setHazardCount(0)
    setGameTime(0)
    setCurrentHazard(null)
    setReactionTime(null)
  }

  if (!isPremium) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <div className="text-6xl mb-6">🔒</div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Premium Feature</h1>
          <p className="text-slate-600 mb-8">
            Hazard Perception Simulators are available with Premium subscription.
            Upgrade to access immersive training environments.
          </p>
          <button className="btn-primary">
            Upgrade to Premium
          </button>
        </div>
      </div>
    )
  }

  if (selectedScenario && simulatorActive) {
    return (
      <div className="min-h-screen bg-slate-900 text-white">
        {/* HUD */}
        <div className="fixed top-0 left-0 right-0 bg-black bg-opacity-50 p-4 z-10">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>{gameTime.toFixed(1)}s</span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4" />
                <span>Score: {score}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4" />
                <span>Hazards: {hazardCount}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {reactionTime && (
                <div className="text-emerald-400">
                  Reaction: {reactionTime}ms
                </div>
              )}
              <button
                onClick={stopSimulator}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
              >
                End Session
              </button>
            </div>
          </div>
        </div>

        {/* Simulator View */}
        <div className="pt-20 h-screen bg-gradient-to-b from-sky-400 to-slate-400 relative overflow-hidden">
          {/* Road */}
          <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gray-600 perspective-1000">
            <div className="road-markings"></div>
          </div>

          {/* Current Hazard */}
          {currentHazard && (
            <div
              className={`absolute animate-pulse ${
                currentHazard.position === 'left' ? 'left-1/4' : 'right-1/4'
              } bottom-1/3 transform -translate-x-1/2`}
            >
              <div className="bg-red-500 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                <AlertTriangle className="w-6 h-6" />
                <span className="font-bold">{currentHazard.type}</span>
              </div>
            </div>
          )}

          {/* Action Prompt */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-center">
            <div className="bg-black bg-opacity-70 rounded-lg p-6">
              <p className="text-lg mb-4">Watch for hazards and click when you spot one!</p>
              <button
                onClick={respondToHazard}
                disabled={!currentHazard}
                className={`px-8 py-4 rounded-lg font-bold text-lg transition-all ${
                  currentHazard
                    ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                    : 'bg-gray-500 cursor-not-allowed'
                }`}
              >
                BRAKE / RESPOND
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
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Hazard Perception Simulators</h1>
        <p className="text-slate-600">
          Train your situational awareness and reaction times in immersive simulated driving environments.
        </p>
      </div>

      {selectedScenario && !simulatorActive && (
        <div className="card max-w-2xl mx-auto text-center mb-8">
          <div className="text-6xl mb-4">{selectedScenario.image}</div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Session Complete!</h3>
          <div className="bg-emerald-50 rounded-lg p-6 mb-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-emerald-600">{score}</div>
                <div className="text-sm text-slate-600">Final Score</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-600">{hazardCount}</div>
                <div className="text-sm text-slate-600">Hazards Faced</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-600">
                  {reactionTime ? `${reactionTime}ms` : 'N/A'}
                </div>
                <div className="text-sm text-slate-600">Best Reaction</div>
              </div>
            </div>
          </div>
          <button
            onClick={resetSimulator}
            className="btn-primary"
          >
            Try Another Scenario
          </button>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {scenarios.map((scenario) => (
          <div key={scenario.id} className="card hover:shadow-lg transition-shadow">
            <div className="text-center mb-4">
              <div className="text-6xl mb-4">{scenario.image}</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">{scenario.title}</h3>
              <p className="text-slate-600 mb-4">{scenario.description}</p>
              
              <div className="flex items-center justify-center space-x-4 text-sm text-slate-500 mb-4">
                <div className="flex items-center space-x-1">
                  <Target className="w-4 h-4" />
                  <span>{scenario.difficulty}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{scenario.duration}</span>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-slate-900 mb-2">Hazard Types:</h4>
                <div className="flex flex-wrap gap-2 justify-center">
                  {scenario.hazards.map((hazard, index) => (
                    <span
                      key={index}
                      className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-sm"
                    >
                      {hazard}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => startSimulator(scenario)}
                className="btn-primary w-full flex items-center justify-center space-x-2"
              >
                <Play className="w-4 h-4" />
                <span>Start Simulation</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Instructions */}
      <div className="mt-12 bg-slate-100 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">How It Works</h3>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-3xl mb-2">👀</div>
            <h4 className="font-medium text-slate-900 mb-2">Watch</h4>
            <p className="text-sm text-slate-600">
              Keep your eyes on the road and watch for potential hazards
            </p>
          </div>
          <div>
            <div className="text-3xl mb-2">⚡</div>
            <h4 className="font-medium text-slate-900 mb-2">React</h4>
            <p className="text-sm text-slate-600">
              Click the brake button as soon as you spot a hazard
            </p>
          </div>
          <div>
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-medium text-slate-900 mb-2">Improve</h4>
            <p className="text-sm text-slate-600">
              Get scored on reaction time and hazard recognition
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}