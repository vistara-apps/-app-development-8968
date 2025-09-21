import React, { useState, useEffect } from 'react'
import { AlertTriangle, Play, Pause, RotateCcw, Zap, Eye } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const HazardSimulator = () => {
  const { user } = useUser()
  const [selectedScenario, setSelectedScenario] = useState(null)
  const [simulatorStatus, setSimulatorStatus] = useState('idle') // idle, running, paused, complete
  const [currentTime, setCurrentTime] = useState(0)
  const [hazardDetected, setHazardDetected] = useState(false)
  const [reactionTime, setReactionTime] = useState(null)
  const [score, setScore] = useState(0)
  const [hazardEvents, setHazardEvents] = useState([])

  const scenarios = [
    {
      id: 'urban-intersection',
      title: 'Urban Intersection Challenge',
      description: 'Navigate busy city intersections with pedestrians, cyclists, and turning vehicles',
      difficulty: 'Intermediate',
      duration: '3-5 min',
      hazardTypes: ['Pedestrian crossing', 'Cyclist in blind spot', 'Red light runner'],
      environment: 'City streets with traffic lights and crosswalks'
    },
    {
      id: 'highway-conditions',
      title: 'Highway Weather Conditions',
      description: 'Handle sudden weather changes and visibility issues on the highway',
      difficulty: 'Advanced',
      duration: '5-7 min',
      hazardTypes: ['Sudden rain', 'Poor visibility', 'Merging traffic'],
      environment: 'Multi-lane highway with changing weather'
    },
    {
      id: 'residential-area',
      title: 'Residential Area Safety',
      description: 'Identify hazards in quiet residential neighborhoods',
      difficulty: 'Beginner',
      duration: '2-4 min',
      hazardTypes: ['Children playing', 'Parked car doors', 'Pet animals'],
      environment: 'Suburban residential streets with parked cars'
    },
    {
      id: 'night-driving',
      title: 'Night Driving Hazards',
      description: 'Spot potential dangers during nighttime driving conditions',
      difficulty: 'Advanced',
      duration: '4-6 min',
      hazardTypes: ['Poor lighting', 'Drunk pedestrians', 'Fatigued drivers'],
      environment: 'Dark city streets with limited street lighting'
    }
  ]

  const mockHazards = [
    { time: 15, type: 'Pedestrian suddenly appears', severity: 'high' },
    { time: 32, type: 'Car door opens', severity: 'medium' },
    { time: 48, type: 'Cyclist in blind spot', severity: 'high' },
    { time: 67, type: 'Emergency vehicle approaching', severity: 'medium' },
    { time: 85, type: 'Sudden braking ahead', severity: 'high' }
  ]

  useEffect(() => {
    let interval
    if (simulatorStatus === 'running') {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          const newTime = prev + 1
          
          // Check for hazards
          const currentHazard = mockHazards.find(hazard => hazard.time === newTime)
          if (currentHazard) {
            setHazardDetected(true)
            const hazardStart = Date.now()
            
            // Auto-detect after random time if user doesn't respond
            setTimeout(() => {
              if (hazardDetected) {
                const reaction = Date.now() - hazardStart
                setReactionTime(reaction)
                setHazardEvents(prev => [...prev, { ...currentHazard, reactionTime: reaction }])
                setHazardDetected(false)
              }
            }, Math.random() * 3000 + 1000)
          }
          
          // End simulation
          if (newTime >= 90) {
            setSimulatorStatus('complete')
            calculateFinalScore()
          }
          
          return newTime
        })
      }, 1000)
    }
    
    return () => clearInterval(interval)
  }, [simulatorStatus, hazardDetected])

  const calculateFinalScore = () => {
    const avgReactionTime = hazardEvents.reduce((sum, event) => sum + event.reactionTime, 0) / hazardEvents.length
    const baseScore = Math.max(0, 100 - (avgReactionTime / 100))
    setScore(Math.round(baseScore))
  }

  const startSimulator = (scenario) => {
    setSelectedScenario(scenario)
    setSimulatorStatus('running')
    setCurrentTime(0)
    setHazardEvents([])
    setScore(0)
  }

  const detectHazard = () => {
    if (hazardDetected) {
      const reaction = Date.now() - (Date.now() - 1000) // Simplified for demo
      setReactionTime(reaction)
      setHazardDetected(false)
      
      // Find current hazard and add to events
      const currentHazard = mockHazards.find(hazard => Math.abs(hazard.time - currentTime) <= 2)
      if (currentHazard) {
        setHazardEvents(prev => [...prev, { ...currentHazard, reactionTime: reaction }])
      }
    }
  }

  const resetSimulator = () => {
    setSelectedScenario(null)
    setSimulatorStatus('idle')
    setCurrentTime(0)
    setHazardDetected(false)
    setReactionTime(null)
    setScore(0)
    setHazardEvents([])
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (user.subscriptionTier === 'basic') {
    return (
      <div className="card text-center">
        <AlertTriangle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-primary mb-2">Premium Feature</h2>
        <p className="text-gray-600 mb-4">
          Hazard perception simulators are available for Premium subscribers. Upgrade to access this feature.
        </p>
        <button className="btn-primary">Upgrade to Premium</button>
      </div>
    )
  }

  if (simulatorStatus === 'running' && selectedScenario) {
    return (
      <div className="space-y-lg animate-fade-in">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-primary">{selectedScenario.title}</h2>
            <div className="flex items-center space-x-4">
              <div className="text-lg font-mono text-accent">{formatTime(currentTime)}</div>
              <button onClick={() => setSimulatorStatus('paused')} className="btn-secondary">
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </button>
              <button onClick={resetSimulator} className="btn-secondary">
                <RotateCcw className="h-4 w-4 mr-2" />
                Exit
              </button>
            </div>
          </div>

          {/* Simulation View */}
          <div className="relative">
            <div className="bg-gradient-to-b from-blue-400 to-green-400 rounded-lg h-96 flex items-center justify-center relative overflow-hidden">
              {/* Simulated driving view */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-600 to-transparent opacity-60"></div>
              <div className="text-center text-white z-10">
                <div className="text-lg font-semibold mb-2">{selectedScenario.environment}</div>
                <div className="text-sm opacity-90">Speed: 35 mph | Weather: Clear</div>
              </div>
              
              {/* Hazard Alert */}
              {hazardDetected && (
                <div className="absolute inset-0 bg-red-500 bg-opacity-20 flex items-center justify-center animate-pulse">
                  <div className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold text-lg">
                    ⚠️ HAZARD DETECTED! Click to React
                  </div>
                </div>
              )}
              
              {/* Moving elements simulation */}
              <div className="absolute bottom-4 left-4 w-12 h-8 bg-blue-600 rounded opacity-80 animate-pulse"></div>
              <div className="absolute top-1/3 right-8 w-8 h-4 bg-yellow-500 rounded opacity-60 animate-bounce"></div>
            </div>

            {/* Hazard Detection Button */}
            <div className="absolute bottom-4 right-4">
              <button
                onClick={detectHazard}
                className={`w-16 h-16 rounded-full font-bold text-white text-lg transition-all duration-200 ${
                  hazardDetected 
                    ? 'bg-red-500 scale-110 animate-pulse' 
                    : 'bg-accent hover:bg-accent/80'
                }`}
              >
                <Eye className="h-6 w-6 mx-auto" />
              </button>
            </div>
          </div>

          {/* Progress and Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="card bg-accent/5">
              <div className="text-2xl font-bold text-accent">{hazardEvents.length}</div>
              <div className="text-sm text-gray-600">Hazards Detected</div>
            </div>
            <div className="card bg-accent/5">
              <div className="text-2xl font-bold text-accent">
                {hazardEvents.length > 0 
                  ? Math.round(hazardEvents.reduce((sum, e) => sum + e.reactionTime, 0) / hazardEvents.length)
                  : 0}ms
              </div>
              <div className="text-sm text-gray-600">Avg Reaction Time</div>
            </div>
            <div className="card bg-accent/5">
              <div className="text-2xl font-bold text-accent">{Math.round((currentTime / 90) * 100)}%</div>
              <div className="text-sm text-gray-600">Progress</div>
            </div>
          </div>

          {/* Recent Hazards */}
          {hazardEvents.length > 0 && (
            <div className="card">
              <h4 className="text-lg font-semibold text-primary mb-4">Recent Hazards Detected</h4>
              <div className="space-y-2">
                {hazardEvents.slice(-3).map((event, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-gray-700">{event.type}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        event.severity === 'high' 
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {event.severity}
                      </span>
                      <span className="text-sm text-gray-600">{event.reactionTime}ms</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (simulatorStatus === 'complete' && selectedScenario) {
    return (
      <div className="space-y-lg animate-fade-in">
        <div className="card text-center">
          <Zap className="h-16 w-16 text-accent mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-primary mb-2">Simulation Complete!</h2>
          <p className="text-gray-600 mb-6">You've completed the {selectedScenario.title} simulation.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="card bg-accent/5">
              <div className="text-2xl font-bold text-accent">{score}/100</div>
              <div className="text-sm text-gray-600">Overall Score</div>
            </div>
            <div className="card bg-accent/5">
              <div className="text-2xl font-bold text-accent">{hazardEvents.length}</div>
              <div className="text-sm text-gray-600">Hazards Detected</div>
            </div>
            <div className="card bg-accent/5">
              <div className="text-2xl font-bold text-accent">
                {hazardEvents.length > 0 
                  ? Math.round(hazardEvents.reduce((sum, e) => sum + e.reactionTime, 0) / hazardEvents.length)
                  : 0}ms
              </div>
              <div className="text-sm text-gray-600">Avg Reaction Time</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-md">
              <h4 className="font-semibold text-green-800 mb-2">Strengths:</h4>
              <ul className="text-left text-green-700 space-y-1">
                <li>• Good hazard detection rate</li>
                <li>• Consistent reaction times</li>
                <li>• Proper scanning technique</li>
              </ul>
            </div>
            
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-md">
              <h4 className="font-semibold text-amber-800 mb-2">Areas for Improvement:</h4>
              <ul className="text-left text-amber-700 space-y-1">
                <li>• Work on faster reaction times</li>
                <li>• Practice scanning patterns</li>
                <li>• Focus on high-severity hazards first</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button onClick={resetSimulator} className="btn-secondary">
              Try Another Scenario
            </button>
            <button onClick={() => startSimulator(selectedScenario)} className="btn-primary">
              Retry This Scenario
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-lg animate-fade-in">
      <div className="card">
        <h2 className="text-2xl font-semibold text-primary mb-4">Hazard Perception Simulators</h2>
        <p className="text-gray-600 mb-6">
          Train your situational awareness and reaction times with immersive driving scenarios that test your ability to identify and respond to potential hazards.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {scenarios.map((scenario) => (
            <div key={scenario.id} className="card border border-gray-200 hover:border-accent transition-colors duration-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">{scenario.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{scenario.description}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-accent flex-shrink-0" />
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Environment:</span>
                  <span className="text-gray-800">{scenario.environment}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="text-gray-800">{scenario.duration}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Difficulty:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    scenario.difficulty === 'Beginner' 
                      ? 'bg-green-100 text-green-800'
                      : scenario.difficulty === 'Intermediate'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                  }`}>
                    {scenario.difficulty}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold text-primary mb-2">Hazard Types:</h4>
                <div className="flex flex-wrap gap-2">
                  {scenario.hazardTypes.map((hazard, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      {hazard}
                    </span>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => startSimulator(scenario)}
                className="btn-primary w-full"
              >
                <Play className="h-4 w-4 mr-2" />
                Start Simulation
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HazardSimulator