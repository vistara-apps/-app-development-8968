import React, { useState } from 'react'
import { Globe, Play, Clock, MapPin, CloudRain, Sun, CloudSnow } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const RealWorldScenarios = () => {
  const { user } = useUser()
  const [selectedScenario, setSelectedScenario] = useState(null)
  const [scenarioStatus, setScenarioStatus] = useState('idle')
  const [currentPhase, setCurrentPhase] = useState(0)
  const [score, setScore] = useState(0)

  const scenarios = [
    {
      id: 'highway-merging',
      title: 'Highway Merging Mastery',
      description: 'Learn to safely merge onto busy highways during rush hour traffic',
      difficulty: 'Advanced',
      duration: '8-12 min',
      location: 'I-95 North Entry Ramp',
      weather: 'Clear',
      icon: <Sun className="h-5 w-5" />,
      phases: [
        {
          title: 'Approach Assessment',
          description: 'Evaluate traffic conditions and identify merge opportunities',
          challenges: ['Heavy traffic', 'Fast-moving vehicles', 'Limited visibility']
        },
        {
          title: 'Acceleration Lane Strategy',
          description: 'Use the acceleration lane to match highway speed',
          challenges: ['Speed matching', 'Gap identification', 'Mirror usage']
        },
        {
          title: 'Safe Merge Execution',
          description: 'Execute the merge smoothly into traffic flow',
          challenges: ['Timing', 'Signaling', 'Space management']
        },
        {
          title: 'Post-Merge Positioning',
          description: 'Maintain safe following distance and lane position',
          challenges: ['Following distance', 'Lane discipline', 'Speed control']
        }
      ]
    },
    {
      id: 'adverse-weather',
      title: 'Adverse Weather Conditions',
      description: 'Navigate safely through rain, snow, and reduced visibility',
      difficulty: 'Advanced',
      duration: '10-15 min',
      location: 'Mountain Highway',
      weather: 'Heavy Rain',
      icon: <CloudRain className="h-5 w-5" />,
      phases: [
        {
          title: 'Weather Assessment',
          description: 'Evaluate weather conditions and adjust driving strategy',
          challenges: ['Visibility reduction', 'Road conditions', 'Speed adjustment']
        },
        {
          title: 'Speed and Following Distance',
          description: 'Maintain appropriate speed and increase following distance',
          challenges: ['Hydroplaning risk', 'Brake distance', 'Visibility']
        },
        {
          title: 'Hazard Navigation',
          description: 'Navigate through puddles, wet curves, and other vehicles',
          challenges: ['Aquaplaning', 'Curve handling', 'Emergency situations']
        }
      ]
    },
    {
      id: 'complex-intersection',
      title: 'Complex Intersection Navigation',
      description: 'Master multi-lane intersections with multiple traffic signals',
      difficulty: 'Intermediate',
      duration: '6-8 min',
      location: 'Downtown Commercial District',
      weather: 'Clear',
      icon: <Sun className="h-5 w-5" />,
      phases: [
        {
          title: 'Approach Planning',
          description: 'Plan your approach and lane positioning before the intersection',
          challenges: ['Lane selection', 'Signal reading', 'Traffic flow']
        },
        {
          title: 'Pedestrian Awareness',
          description: 'Safely navigate while accounting for pedestrians and cyclists',
          challenges: ['Crosswalk monitoring', 'Right of way', 'Blind spots']
        },
        {
          title: 'Turn Execution',
          description: 'Execute turns safely while managing traffic from multiple directions',
          challenges: ['Gap judgment', 'Turn signals', 'Oncoming traffic']
        }
      ]
    },
    {
      id: 'winter-driving',
      title: 'Winter Driving Conditions',
      description: 'Handle icy roads, snow, and cold weather driving challenges',
      difficulty: 'Expert',
      duration: '12-18 min',
      location: 'Mountain Pass',
      weather: 'Snow/Ice',
      icon: <CloudSnow className="h-5 w-5" />,
      phases: [
        {
          title: 'Pre-Drive Preparation',
          description: 'Prepare vehicle and assess conditions before driving',
          challenges: ['Vehicle preparation', 'Route planning', 'Equipment check']
        },
        {
          title: 'Controlled Acceleration',
          description: 'Practice smooth acceleration and braking on slippery surfaces',
          challenges: ['Traction control', 'Gentle inputs', 'Skid prevention']
        },
        {
          title: 'Emergency Maneuvers',
          description: 'Handle skids, emergency stops, and loss of traction',
          challenges: ['Skid recovery', 'Emergency braking', 'Steering control']
        }
      ]
    }
  ]

  const startScenario = (scenario) => {
    setSelectedScenario(scenario)
    setScenarioStatus('running')
    setCurrentPhase(0)
    setScore(0)
    
    // Simulate scenario progression
    setTimeout(() => {
      setScenarioStatus('complete')
      setScore(Math.floor(Math.random() * 20) + 80)
    }, scenario.phases.length * 3000)
  }

  const nextPhase = () => {
    if (currentPhase < selectedScenario.phases.length - 1) {
      setCurrentPhase(prev => prev + 1)
    }
  }

  const resetScenario = () => {
    setSelectedScenario(null)
    setScenarioStatus('idle')
    setCurrentPhase(0)
    setScore(0)
  }

  if (user.subscriptionTier === 'basic') {
    return (
      <div className="card text-center">
        <Globe className="h-12 w-12 text-amber-500 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-primary mb-2">Premium Feature</h2>
        <p className="text-gray-600 mb-4">
          Real-world scenario training is available for Premium subscribers. Upgrade to access this feature.
        </p>
        <button className="btn-primary">Upgrade to Premium</button>
      </div>
    )
  }

  if (scenarioStatus === 'running' && selectedScenario) {
    return (
      <div className="space-y-lg animate-fade-in">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-primary">{selectedScenario.title}</h2>
            <button onClick={resetScenario} className="btn-secondary">
              Exit Scenario
            </button>
          </div>

          {/* Scenario Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-accent" />
              <span className="text-gray-700">{selectedScenario.location}</span>
            </div>
            <div className="flex items-center space-x-2">
              {selectedScenario.icon}
              <span className="text-gray-700">{selectedScenario.weather}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-accent" />
              <span className="text-gray-700">{selectedScenario.duration}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Phase {currentPhase + 1} of {selectedScenario.phases.length}</span>
              <span>{Math.round(((currentPhase + 1) / selectedScenario.phases.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentPhase + 1) / selectedScenario.phases.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Current Phase */}
          <div className="card bg-accent/5 border border-accent/20 mb-6">
            <h3 className="text-xl font-semibold text-primary mb-3">
              Phase {currentPhase + 1}: {selectedScenario.phases[currentPhase].title}
            </h3>
            <p className="text-gray-700 mb-4">{selectedScenario.phases[currentPhase].description}</p>
            
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">Key Challenges:</h4>
              <ul className="list-disc list-inside space-y-1">
                {selectedScenario.phases[currentPhase].challenges.map((challenge, index) => (
                  <li key={index} className="text-gray-700">{challenge}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Simulation View */}
          <div className="bg-gradient-to-b from-sky-400 to-green-400 rounded-lg h-64 flex items-center justify-center relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-t from-gray-700 to-transparent opacity-40 rounded-lg"></div>
            <div className="text-center text-white z-10">
              <div className="text-lg font-semibold mb-2">
                {selectedScenario.phases[currentPhase].title} in Progress
              </div>
              <div className="text-sm opacity-90">
                Location: {selectedScenario.location} | Weather: {selectedScenario.weather}
              </div>
            </div>
            
            {/* Animated elements */}
            <div className="absolute bottom-4 left-1/4 w-8 h-12 bg-blue-600 rounded opacity-70 animate-bounce"></div>
            <div className="absolute top-1/3 right-1/4 w-10 h-6 bg-red-500 rounded opacity-60 animate-pulse"></div>
          </div>

          {/* Actions */}
          <div className="flex justify-between">
            <button 
              onClick={() => setCurrentPhase(Math.max(0, currentPhase - 1))}
              disabled={currentPhase === 0}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous Phase
            </button>
            <button 
              onClick={nextPhase}
              disabled={currentPhase === selectedScenario.phases.length - 1}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next Phase
            </button>
          </div>

          {/* All Phases Overview */}
          <div className="card mt-6">
            <h4 className="text-lg font-semibold text-primary mb-4">Scenario Overview</h4>
            <div className="space-y-3">
              {selectedScenario.phases.map((phase, index) => (
                <div 
                  key={index}
                  className={`flex items-start space-x-3 p-3 rounded-md transition-colors duration-200 ${
                    index === currentPhase 
                      ? 'bg-accent/10 border border-accent/30' 
                      : index < currentPhase 
                        ? 'bg-green-50 border border-green-200' 
                        : 'bg-gray-50'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${
                    index < currentPhase 
                      ? 'bg-green-500 text-white' 
                      : index === currentPhase 
                        ? 'bg-accent text-white' 
                        : 'bg-gray-300 text-gray-600'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <div className={`font-medium ${
                      index === currentPhase ? 'text-primary' : 'text-gray-700'
                    }`}>
                      {phase.title}
                    </div>
                    <div className="text-sm text-gray-600">{phase.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (scenarioStatus === 'complete' && selectedScenario) {
    return (
      <div className="space-y-lg animate-fade-in">
        <div className="card text-center">
          <Globe className="h-16 w-16 text-accent mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-primary mb-2">Scenario Complete!</h2>
          <p className="text-gray-600 mb-6">You've successfully completed the {selectedScenario.title} scenario.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="card bg-accent/5">
              <div className="text-2xl font-bold text-accent">{score}/100</div>
              <div className="text-sm text-gray-600">Final Score</div>
            </div>
            <div className="card bg-accent/5">
              <div className="text-2xl font-bold text-accent">{selectedScenario.phases.length}</div>
              <div className="text-sm text-gray-600">Phases Completed</div>
            </div>
            <div className="card bg-accent/5">
              <div className="text-2xl font-bold text-accent">{selectedScenario.difficulty}</div>
              <div className="text-sm text-gray-600">Difficulty Level</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-md">
              <h4 className="font-semibold text-green-800 mb-2">Scenario Mastery:</h4>
              <ul className="text-left text-green-700 space-y-1">
                <li>• Successfully navigated all phases</li>
                <li>• Demonstrated proper safety procedures</li>
                <li>• Applied defensive driving techniques</li>
              </ul>
            </div>
            
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
              <h4 className="font-semibold text-blue-800 mb-2">Skills Developed:</h4>
              <ul className="text-left text-blue-700 space-y-1">
                <li>• {selectedScenario.title.toLowerCase()} techniques</li>
                <li>• Situational awareness in {selectedScenario.weather.toLowerCase()} conditions</li>
                <li>• Advanced vehicle control and positioning</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button onClick={resetScenario} className="btn-secondary">
              Try Another Scenario
            </button>
            <button onClick={() => startScenario(selectedScenario)} className="btn-primary">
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
        <h2 className="text-2xl font-semibold text-primary mb-4">Real-World Scenario Modules</h2>
        <p className="text-gray-600 mb-6">
          Build confidence by practicing and mastering the most challenging aspects of real-world driving in controlled, progressive training modules.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {scenarios.map((scenario) => (
            <div key={scenario.id} className="card border border-gray-200 hover:border-accent transition-colors duration-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">{scenario.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{scenario.description}</p>
                </div>
                <Globe className="h-8 w-8 text-accent flex-shrink-0" />
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Location:</span>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3 text-gray-500" />
                    <span className="text-gray-800">{scenario.location}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Weather:</span>
                  <div className="flex items-center space-x-1">
                    {scenario.icon}
                    <span className="text-gray-800">{scenario.weather}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3 text-gray-500" />
                    <span className="text-gray-800">{scenario.duration}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Difficulty:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    scenario.difficulty === 'Beginner' 
                      ? 'bg-green-100 text-green-800'
                      : scenario.difficulty === 'Intermediate'
                        ? 'bg-yellow-100 text-yellow-800'
                        : scenario.difficulty === 'Advanced'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-red-100 text-red-800'
                  }`}>
                    {scenario.difficulty}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold text-primary mb-2">Training Phases ({scenario.phases.length}):</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  {scenario.phases.map((phase, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-accent font-semibold">{index + 1}.</span>
                      <span>{phase.title}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => startScenario(scenario)}
                className="btn-primary w-full"
              >
                <Play className="h-4 w-4 mr-2" />
                Start Scenario
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RealWorldScenarios