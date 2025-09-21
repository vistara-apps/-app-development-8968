import React, { useState } from 'react'
import { Target, CheckCircle, RotateCcw, Timer, Award } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const SkillDrills = () => {
  const { user, addPracticeLog } = useUser()
  const [selectedDrill, setSelectedDrill] = useState(null)
  const [drillStatus, setDrillStatus] = useState('idle') // idle, running, complete
  const [currentStep, setCurrentStep] = useState(0)
  const [score, setScore] = useState(0)
  const [timeElapsed, setTimeElapsed] = useState(0)

  const drills = [
    {
      id: 'parallel-parking',
      title: 'Parallel Parking',
      description: 'Master the art of parallel parking with step-by-step guidance',
      difficulty: 'Intermediate',
      estimatedTime: '5-10 min',
      steps: [
        'Pull alongside the front car, leaving 2 feet of space',
        'Put the car in reverse and begin backing up',
        'Turn the wheel full right when your rear bumper aligns with the front car\'s rear bumper',
        'Continue backing until your car is at a 45-degree angle',
        'Turn the wheel full left and continue backing',
        'Straighten the wheel when your car is parallel to the curb'
      ]
    },
    {
      id: 'lane-change',
      title: 'Safe Lane Changes',
      description: 'Practice smooth and safe lane changing techniques',
      difficulty: 'Beginner',
      estimatedTime: '3-5 min',
      steps: [
        'Check your rearview mirror',
        'Check your side mirror for the target lane',
        'Signal your intention to change lanes',
        'Check your blind spot by looking over your shoulder',
        'Begin moving into the new lane gradually',
        'Turn off your signal once the lane change is complete'
      ]
    },
    {
      id: 'three-point-turn',
      title: 'Three-Point Turn',
      description: 'Learn to safely turn around in tight spaces',
      difficulty: 'Beginner',
      estimatedTime: '4-6 min',
      steps: [
        'Pull over to the right side of the road and stop',
        'Check for traffic in both directions',
        'Turn the steering wheel fully to the left',
        'Move forward slowly until you reach the opposite curb',
        'Put the car in reverse and turn the wheel fully right',
        'Back up until you can complete the turn forward'
      ]
    },
    {
      id: 'highway-merging',
      title: 'Highway Merging',
      description: 'Safely merge onto highways and manage speed',
      difficulty: 'Advanced',
      estimatedTime: '7-12 min',
      steps: [
        'Use the acceleration lane to match highway speed',
        'Check mirrors and identify a safe gap',
        'Signal your intention to merge',
        'Check blind spots before changing lanes',
        'Merge smoothly into traffic flow',
        'Maintain appropriate following distance'
      ]
    }
  ]

  const startDrill = (drill) => {
    setSelectedDrill(drill)
    setDrillStatus('running')
    setCurrentStep(0)
    setScore(0)
    setTimeElapsed(0)
    
    // Simulate timer
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1)
    }, 1000)
    
    // Auto-complete drill after some time for demo
    setTimeout(() => {
      clearInterval(timer)
      const finalScore = Math.floor(Math.random() * 20) + 80
      setScore(finalScore)
      setDrillStatus('complete')
      
      // Add to practice logs
      addPracticeLog({
        userId: user.userId,
        drillType: drill.id,
        timestamp: new Date(),
        performanceMetrics: {
          score: finalScore,
          time: timeElapsed + 5,
          attempts: 1
        }
      })
    }, drill.steps.length * 2000)
  }

  const nextStep = () => {
    if (currentStep < selectedDrill.steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const resetDrill = () => {
    setSelectedDrill(null)
    setDrillStatus('idle')
    setCurrentStep(0)
    setScore(0)
    setTimeElapsed(0)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (drillStatus === 'running' && selectedDrill) {
    return (
      <div className="space-y-lg animate-fade-in">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-primary">{selectedDrill.title}</h2>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-600">
                <Timer className="h-5 w-5" />
                <span>{formatTime(timeElapsed)}</span>
              </div>
              <button onClick={resetDrill} className="btn-secondary">
                <RotateCcw className="h-4 w-4 mr-2" />
                Exit
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Step {currentStep + 1} of {selectedDrill.steps.length}</span>
              <span>{Math.round(((currentStep + 1) / selectedDrill.steps.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / selectedDrill.steps.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Current Step */}
          <div className="card bg-accent/5 border border-accent/20">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center font-semibold flex-shrink-0">
                {currentStep + 1}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary mb-2">Current Step</h3>
                <p className="text-gray-700">{selectedDrill.steps[currentStep]}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-between mt-6">
            <button 
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous Step
            </button>
            <button 
              onClick={nextStep}
              disabled={currentStep === selectedDrill.steps.length - 1}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next Step
            </button>
          </div>

          {/* All Steps Preview */}
          <div className="mt-8">
            <h4 className="text-lg font-semibold text-primary mb-4">All Steps</h4>
            <div className="space-y-3">
              {selectedDrill.steps.map((step, index) => (
                <div 
                  key={index}
                  className={`flex items-start space-x-3 p-3 rounded-md transition-colors duration-200 ${
                    index === currentStep 
                      ? 'bg-accent/10 border border-accent/30' 
                      : index < currentStep 
                        ? 'bg-green-50 border border-green-200' 
                        : 'bg-gray-50'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${
                    index < currentStep 
                      ? 'bg-green-500 text-white' 
                      : index === currentStep 
                        ? 'bg-accent text-white' 
                        : 'bg-gray-300 text-gray-600'
                  }`}>
                    {index < currentStep ? <CheckCircle className="h-4 w-4" /> : index + 1}
                  </div>
                  <span className={`${
                    index === currentStep ? 'font-semibold text-primary' : 'text-gray-700'
                  }`}>
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (drillStatus === 'complete' && selectedDrill) {
    return (
      <div className="space-y-lg animate-fade-in">
        <div className="card text-center">
          <Award className="h-16 w-16 text-accent mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-primary mb-2">Drill Complete!</h2>
          <p className="text-gray-600 mb-6">Great job completing the {selectedDrill.title} drill.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="card bg-accent/5">
              <div className="text-2xl font-bold text-accent">{score}/100</div>
              <div className="text-sm text-gray-600">Final Score</div>
            </div>
            <div className="card bg-accent/5">
              <div className="text-2xl font-bold text-accent">{formatTime(timeElapsed)}</div>
              <div className="text-sm text-gray-600">Time Taken</div>
            </div>
            <div className="card bg-accent/5">
              <div className="text-2xl font-bold text-accent">1</div>
              <div className="text-sm text-gray-600">Attempts</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-green-50 border border-green-200 rounded-md">
              <h4 className="font-semibold text-green-800 mb-2">What You Did Well:</h4>
              <ul className="text-left text-green-700 space-y-1">
                <li>• Followed all safety procedures correctly</li>
                <li>• Maintained good control throughout the maneuver</li>
                <li>• Completed the drill efficiently</li>
              </ul>
            </div>
            
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-md">
              <h4 className="font-semibold text-amber-800 mb-2">Tips for Improvement:</h4>
              <ul className="text-left text-amber-700 space-y-1">
                <li>• Practice checking mirrors more frequently</li>
                <li>• Take more time to ensure proper positioning</li>
                <li>• Consider practicing in different environments</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button onClick={resetDrill} className="btn-secondary">
              Try Another Drill
            </button>
            <button onClick={() => startDrill(selectedDrill)} className="btn-primary">
              Practice Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-lg animate-fade-in">
      <div className="card">
        <h2 className="text-2xl font-semibold text-primary mb-4">AI-Powered Skill Drills</h2>
        <p className="text-gray-600 mb-6">
          Practice specific driving maneuvers with interactive drills that provide real-time feedback and personalized coaching.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {drills.map((drill) => (
            <div key={drill.id} className="card border border-gray-200 hover:border-accent transition-colors duration-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">{drill.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{drill.description}</p>
                </div>
                <Target className="h-8 w-8 text-accent flex-shrink-0" />
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  drill.difficulty === 'Beginner' 
                    ? 'bg-green-100 text-green-800'
                    : drill.difficulty === 'Intermediate'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                }`}>
                  {drill.difficulty}
                </span>
                <span>{drill.estimatedTime}</span>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold text-primary mb-2">Steps ({drill.steps.length}):</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  {drill.steps.slice(0, 3).map((step, index) => (
                    <li key={index}>• {step}</li>
                  ))}
                  {drill.steps.length > 3 && (
                    <li className="text-accent font-medium">+ {drill.steps.length - 3} more steps</li>
                  )}
                </ul>
              </div>

              <button 
                onClick={() => startDrill(drill)}
                className="btn-primary w-full"
              >
                Start Drill
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SkillDrills