import React, { useState } from 'react'
import { Upload, Play, CheckCircle, AlertCircle, TrendingUp, Target, Clock } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function VideoAnalysis() {
  const [uploadedVideo, setUploadedVideo] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [analysisResults, setAnalysisResults] = useState(null)
  const { updateProgress } = useAuth()

  const handleVideoUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      setUploadedVideo({
        name: file.name,
        size: file.size,
        url: URL.createObjectURL(file)
      })
      setAnalysisComplete(false)
      setAnalysisResults(null)
    }
  }

  const startAnalysis = () => {
    setAnalyzing(true)
    
    // Simulate AI analysis with realistic delay
    setTimeout(() => {
      const mockResults = {
        overallScore: Math.floor(Math.random() * 20) + 75, // 75-95 score
        analysisTime: '2.3 minutes',
        insights: [
          {
            category: 'Lane Positioning',
            score: Math.floor(Math.random() * 15) + 80,
            feedback: 'Good lane centering overall. Consider staying more centered during highway sections.',
            improvement: 'Practice maintaining consistent position relative to lane markers.'
          },
          {
            category: 'Speed Management',
            score: Math.floor(Math.random() * 10) + 85,
            feedback: 'Appropriate speed control with smooth acceleration and braking.',
            improvement: 'Try to anticipate traffic flow changes earlier to reduce braking frequency.'
          },
          {
            category: 'Observation Skills',
            score: Math.floor(Math.random() * 20) + 70,
            feedback: 'Mirror checks could be more frequent, especially before lane changes.',
            improvement: 'Develop a systematic scanning pattern: mirrors every 5-8 seconds.'
          },
          {
            category: 'Decision Making',
            score: Math.floor(Math.random() * 15) + 80,
            feedback: 'Good gap selection and timing for maneuvers.',
            improvement: 'Increase following distance in heavy traffic for better reaction time.'
          }
        ],
        keyMoments: [
          { time: '0:45', event: 'Lane change without signal', severity: 'warning' },
          { time: '1:23', event: 'Excellent gap assessment', severity: 'positive' },
          { time: '2:10', event: 'Late braking at intersection', severity: 'warning' },
          { time: '3:05', event: 'Smooth parking execution', severity: 'positive' }
        ]
      }
      
      setAnalysisResults(mockResults)
      setAnalyzing(false)
      setAnalysisComplete(true)
      
      // Update user progress
      updateProgress({ 
        videoAnalyses: Date.now(), // Using timestamp as simple counter
        totalScore: mockResults.overallScore 
      })
    }, 3000)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Video Analysis & Feedback</h1>
        <p className="text-slate-600">
          Upload your driving videos and get detailed AI-powered analysis with personalized feedback.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Upload Section */}
        <div className="lg:col-span-2">
          <div className="card mb-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Upload Driving Video</h3>
            
            {!uploadedVideo ? (
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors">
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-slate-900 mb-2">
                  Drag and drop your video here
                </h4>
                <p className="text-slate-600 mb-4">
                  or click to browse files (MP4, MOV, AVI supported)
                </p>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoUpload}
                  className="hidden"
                  id="video-upload"
                />
                <label
                  htmlFor="video-upload"
                  className="btn-primary cursor-pointer inline-block"
                >
                  Select Video File
                </label>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <Play className="w-8 h-8 text-emerald-600" />
                    <div>
                      <p className="font-medium text-slate-900">{uploadedVideo.name}</p>
                      <p className="text-sm text-slate-500">
                        {(uploadedVideo.size / (1024 * 1024)).toFixed(1)} MB
                      </p>
                    </div>
                  </div>
                </div>
                
                <video
                  src={uploadedVideo.url}
                  controls
                  className="w-full rounded-lg"
                  style={{ maxHeight: '400px' }}
                />
                
                {!analyzing && !analysisComplete && (
                  <button
                    onClick={startAnalysis}
                    className="btn-primary w-full"
                  >
                    Start AI Analysis
                  </button>
                )}
                
                {analyzing && (
                  <div className="text-center py-8">
                    <div className="animate-spin w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-slate-600">Analyzing your driving video...</p>
                    <p className="text-sm text-slate-500">This usually takes 2-3 minutes</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Analysis Results */}
          {analysisComplete && analysisResults && (
            <div className="space-y-6">
              {/* Overall Score */}
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-slate-900">Overall Performance</h3>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span className="text-sm text-slate-500">{analysisResults.analysisTime}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-emerald-600 mb-1">
                      {analysisResults.overallScore}
                    </div>
                    <div className="text-sm text-slate-600">Overall Score</div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="bg-slate-200 rounded-full h-3">
                      <div
                        className="bg-emerald-500 h-3 rounded-full transition-all duration-1000"
                        style={{ width: `${analysisResults.overallScore}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Category Breakdown */}
              <div className="card">
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Detailed Analysis</h3>
                <div className="space-y-4">
                  {analysisResults.insights.map((insight, index) => (
                    <div key={index} className="border-l-4 border-emerald-400 pl-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-slate-900">{insight.category}</h4>
                        <span className="text-lg font-semibold text-emerald-600">
                          {insight.score}/100
                        </span>
                      </div>
                      <p className="text-slate-600 mb-2">{insight.feedback}</p>
                      <p className="text-sm text-slate-500">
                        <strong>Improvement:</strong> {insight.improvement}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Moments */}
              <div className="card">
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Key Moments</h3>
                <div className="space-y-3">
                  {analysisResults.keyMoments.map((moment, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-slate-50">
                      {moment.severity === 'positive' ? (
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-amber-500" />
                      )}
                      <div className="flex-1">
                        <span className="font-medium text-slate-700">{moment.time}</span>
                        <span className="text-slate-600 ml-2">{moment.event}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Tips for Better Analysis</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-start space-x-2">
                <Target className="w-4 h-4 text-emerald-500 mt-0.5" />
                <span>Record at least 5-10 minutes of driving</span>
              </li>
              <li className="flex items-start space-x-2">
                <Target className="w-4 h-4 text-emerald-500 mt-0.5" />
                <span>Include various maneuvers and scenarios</span>
              </li>
              <li className="flex items-start space-x-2">
                <Target className="w-4 h-4 text-emerald-500 mt-0.5" />
                <span>Ensure good lighting and clear view</span>
              </li>
              <li className="flex items-start space-x-2">
                <Target className="w-4 h-4 text-emerald-500 mt-0.5" />
                <span>Mount camera to show road and controls</span>
              </li>
            </ul>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Analysis Features</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span className="text-sm text-slate-600">Lane positioning analysis</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span className="text-sm text-slate-600">Speed management review</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span className="text-sm text-slate-600">Observation pattern tracking</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span className="text-sm text-slate-600">Decision timing analysis</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}