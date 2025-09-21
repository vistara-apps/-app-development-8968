import React, { useState } from 'react'
import { Play, CheckCircle, RotateCcw, Target, Clock, Award, ArrowRight } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function SkillDrills() {
  const [selectedDrill, setSelectedDrill] = useState(null)
  const [drillInProgress, setDrillInProgress] = useState(false)
  const [drillComplete, setDrillComplete] = useState(false)
  const [score, setScore] = useState(0)
  const [step, setStep] = useState(0)
  const { updateProgress } = useAuth()

  const drills = [
    {
      id: 'parallel-parking',
      title: 'Parallel Parking Master',
      description: 'Perfect your parallel parking technique with step-by-step guidance',
      difficulty: 'Intermediate',
      duration: '10-15 min',
      skills: ['Spatial awareness', 'Steering control', 'Mirror usage'],
      icon: '🚗',
      steps: [
        'Position your vehicle alongside the front car',
        'Reverse at 45-degree angle until rear wheel aligns',
        'Straighten wheel and continue backing',
        'Turn wheel full left to complete the maneuver',
        'Straighten and center in the space'
      ]
    },
    {
      id: 'highway-merging',
      title: 'Highway Merging Pro',
      description: 'Master safe and confident highway merging techniques',
      difficulty: 'Advanced',
      duration: '8-12 min',
      skills: ['Gap assessment', 'Speed matching', 'Signal timing'],
      icon: '🛣️',
      steps: [
        'Check mirrors and signal early',
        'Accelerate to match highway speed',
        'Find appropriate gap in traffic',
        'Execute smooth merge with confidence',
        'Maintain speed and following distance'
      ]
    },
    {
      id: 'three-point-turn',
      title: 'Three-Point Turn Expert',
      description: 'Execute perfect three-point turns in various road conditions',
      difficulty: 'Beginner',
      duration: '5-8 min',
      skills: ['Turning radius', 'Traffic awareness', 'Coordination'],
      icon: '↩️',
      steps: [
        'Check traffic in both directions',
        'Turn wheel fully right and move forward',
        'Stop near curb and shift to reverse',
        'Turn wheel fully left and back up',
        'Straighten wheel and complete the turn'
      ]
    },
    {
      id: 'lane-changing',
      title: 'Lane Change Master',
      description: 'Safe and smooth lane changing in various traffic conditions',
      difficulty: 'Intermediate',
      duration: '7-10 min',
      skills: ['Mirror checks', 'Signal timing', 'Gap judgment'],
      icon: '⬅️',
      steps: [
        'Check mirrors for traffic behind',
        'Signal your intention early',
        'Check blind spot over shoulder',
        'Execute smooth lane change',
        'Cancel signal and maintain speed'
      ]
    }
  ]

  const startDrill = (drill) => {
    setSelectedDrill(drill)
    setDrillInProgress(true)
    setDrillComplete(false)
    setStep(0)
    setScore(0)
  }

  const nextStep = () => {
    if (step < selectedDrill.steps.length - 1) {
      setStep(step + 1)
      // Simulate scoring
      setScore(score + Math.floor(Math.random() * 20) + 15)
    } else {
      completeDrill()
    }
  }

  const completeDrill = () => {
    const finalScore = Math.min(100, score + Math.floor(Math.random() * 15) + 10)
    setScore(finalScore)
    setDrillComplete(true)
    setDrillInProgress(false)
    
    // Update progress
    updateProgress({ 
      drillsCompleted: Date.now(),
      totalScore: finalScore 
    })
  }

  const resetDrill = () => {
    setSelectedDrill(null)
    setDrillInProgress(false)
    setDrillComplete(false)
    setStep(0)
    setScore(0)
  }

  if (selectedDrill && (drillInProgress || drillComplete)) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{selectedDrill.icon}</div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{selectedDrill.title}</h1>
          <p className="text-slate-600">{selectedDrill.description}</p>
        </div>

        {drillInProgress && (
          <div className="card max-w-2xl mx-auto">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600">
                  Step {step + 1} of {selectedDrill.steps.length}
                </span>
                <span className="text-sm font-medium text-emerald-600">
                  Score: {score}
                </span>
              </div>
              <div className="bg-slate-200 rounded-full h-2">
                <div
                  className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((step + 1) / selectedDrill.steps.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="text-center mb-8">
              <h3 className="text-xl font-semibold text-slate-900 mb-4">
                {selectedDrill.steps[step]}
              </h3>
              
              <div className="bg-slate-50 rounded-lg p-6 mb-6">
                <div className="text-4xl mb-4">🎯</div>
                <p className="text-slate-600">
                  Follow the instruction above and click "Complete Step" when you've executed the maneuver correctly.
                </p>
              </div>

              <button
                onClick={nextStep}
                className="btn-primary"
              >
                {step < selectedDrill.steps.length - 1 ? 'Complete Step' : 'Finish Drill'}
              </button>
            </div>
          </div>
        )}

        {drillComplete && (
          <div className="card max-w-2xl mx-auto text-center">
            <div className="mb-6">
              <Award className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Drill Complete!</h3>
              <p className="text-slate-600">Great job completing the {selectedDrill.title} drill.</p>
            </div>

            <div className="bg-emerald-50 rounded-lg p-6 mb-6">
              <div className="text-4xl font-bold text-emerald-600 mb-2">{score}/100</div>
              <div className="text-slate-700">Final Score</div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-semibold text-slate-900">Steps Completed</div>
                <div className="text-slate-600">{selectedDrill.steps.length}</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-semibold text-slate-900">Difficulty</div>
                <div className="text-slate-600">{selectedDrill.difficulty}</div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={resetDrill}
                className="btn-primary w-full"
              >
                Try Another Drill
              </button>
              <button
                onClick={() => startDrill(selectedDrill)}
                className="btn-secondary w-full"
              >
                Retry This Drill
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">AI-Powered Skill Drills</h1>
        <p className="text-slate-600">
          Master specific driving maneuvers with interactive, personalized drills that provide instant feedback.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
        {drills.map((drill) => (
          <div key={drill.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start space-x-4 mb-4">
              <div className="text-4xl">{drill.icon}</div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{drill.title}</h3>
                <p className="text-slate-600 mb-4">{drill.description}</p>
                
                <div className="flex items-center space-x-4 text-sm text-slate-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Target className="w-4 h-4" />
                    <span>{drill.difficulty}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{drill.duration}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium text-slate-900 mb-2">Skills you'll practice:</h4>
                  <div className="flex flex-wrap gap-2">
                    {drill.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => startDrill(drill)}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <Play className="w-4 h-4" />
                  <span>Start Drill</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tips Section */}
      <div className="mt-12 bg-slate-100 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Drill Tips for Success</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-slate-900 mb-2">Before Starting:</h4>
            <ul className="space-y-1 text-sm text-slate-600">
              <li>• Find a safe practice area with minimal traffic</li>
              <li>• Adjust mirrors and seat position properly</li>
              <li>• Review the drill steps mentally first</li>
              <li>• Start slowly and focus on technique</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-slate-900 mb-2">During Practice:</h4>
            <ul className="space-y-1 text-sm text-slate-600">
              <li>• Follow each step carefully</li>
              <li>• Don't rush - accuracy over speed</li>
              <li>• Pay attention to the AI feedback</li>
              <li>• Repeat challenging steps as needed</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}