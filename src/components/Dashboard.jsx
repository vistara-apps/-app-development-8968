import React from 'react'
import { Play, Upload, Target, AlertTriangle, Globe, TrendingUp } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import FeatureCard from './FeatureCard'

const Dashboard = ({ onNavigate }) => {
  const { user, practiceLogs } = useUser()

  const features = [
    {
      id: 'video-analysis',
      title: 'Video Analysis & Feedback',
      description: 'Upload your driving videos and get AI-powered analysis with personalized feedback.',
      icon: <Upload className="h-8 w-8 text-accent" />,
      action: 'Upload Video',
      variant: 'imageLeft'
    },
    {
      id: 'skill-drills',
      title: 'AI-Powered Skill Drills',
      description: 'Practice specific maneuvers with interactive drills tailored to your skill level.',
      icon: <Target className="h-8 w-8 text-accent" />,
      action: 'Start Drill',
      variant: 'imageRight'
    },
    {
      id: 'hazard-simulator',
      title: 'Hazard Perception Simulators',
      description: 'Train your situational awareness with immersive hazard perception exercises.',
      icon: <AlertTriangle className="h-8 w-8 text-accent" />,
      action: 'Launch Simulator',
      variant: 'imageLeft'
    },
    {
      id: 'real-world',
      title: 'Real-World Scenarios',
      description: 'Master complex driving situations like highway merging and adverse weather.',
      icon: <Globe className="h-8 w-8 text-accent" />,
      action: 'Explore Scenarios',
      variant: 'imageRight'
    }
  ]

  const recentLogs = practiceLogs.slice(-3)

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Welcome Section */}
      <div className="card">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-4 md:space-y-0">
          <div>
            <h2 className="text-2xl font-semibold text-primary mb-2">
              Welcome back, {user.email.split('@')[0]}!
            </h2>
            <p className="text-gray-600">
              Continue your journey to becoming a better driver with AI-powered feedback.
            </p>
          </div>
          <div className="flex items-center space-x-2 text-accent">
            <TrendingUp className="h-5 w-5" />
            <span className="font-semibold">{user.progressData.totalHours}h practiced</span>
          </div>
        </div>
      </div>

      {/* Progress Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent">{user.progressData.videosAnalyzed}</div>
          <div className="text-sm text-gray-600">Videos Analyzed</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent">{user.progressData.drillsCompleted}</div>
          <div className="text-sm text-gray-600">Drills Completed</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent">{user.progressData.simulatorSessions}</div>
          <div className="text-sm text-gray-600">Simulator Sessions</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent">{Math.round(user.progressData.totalHours)}</div>
          <div className="text-sm text-gray-600">Total Hours</div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="space-y-lg">
        <h3 className="text-xl font-semibold text-primary">Your Training Tools</h3>
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.id}
            {...feature}
            onClick={() => onNavigate(feature.id)}
            delay={index * 100}
          />
        ))}
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-semibold text-primary mb-4">Recent Practice Sessions</h3>
        {recentLogs.length > 0 ? (
          <div className="space-y-3">
            {recentLogs.map((log) => (
              <div key={log.logId} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <div className="font-medium text-primary capitalize">
                    {log.drillType.replace('-', ' ')}
                  </div>
                  <div className="text-sm text-gray-600">
                    {log.timestamp.toLocaleDateString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-accent">{log.performanceMetrics.score}%</div>
                  <div className="text-sm text-gray-600">{log.performanceMetrics.attempts} attempts</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No practice sessions yet. Start with a skill drill!</p>
        )}
      </div>
    </div>
  )
}

export default Dashboard