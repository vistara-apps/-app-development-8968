import React, { useState } from 'react'
import { Upload, Play, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const VideoAnalysis = () => {
  const { user } = useUser()
  const [uploadStatus, setUploadStatus] = useState('idle') // idle, uploading, analyzing, complete
  const [analysisResult, setAnalysisResult] = useState(null)
  const [dragOver, setDragOver] = useState(false)

  const handleFileUpload = (file) => {
    if (!file || !file.type.startsWith('video/')) {
      alert('Please upload a video file')
      return
    }

    setUploadStatus('uploading')
    
    // Simulate upload
    setTimeout(() => {
      setUploadStatus('analyzing')
      
      // Simulate AI analysis
      setTimeout(() => {
        const mockAnalysis = {
          overallScore: Math.floor(Math.random() * 30) + 70,
          strengths: [
            'Smooth acceleration and braking',
            'Proper following distance',
            'Good lane positioning'
          ],
          improvements: [
            'Check mirrors more frequently',
            'Signal earlier before turns',
            'Reduce speed in residential areas'
          ],
          technicalMetrics: {
            averageSpeed: '35 mph',
            hardBraking: 2,
            rapidAcceleration: 1,
            phoneUse: 0
          },
          recommendations: [
            'Practice mirror checks every 5-8 seconds',
            'Use 3-second rule for following distance',
            'Complete defensive driving module'
          ]
        }
        
        setAnalysisResult(mockAnalysis)
        setUploadStatus('complete')
      }, 3000)
    }, 1500)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    handleFileUpload(file)
  }

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    handleFileUpload(file)
  }

  if (user.subscriptionTier === 'basic' && uploadStatus === 'idle') {
    return (
      <div className="card text-center">
        <AlertCircle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-primary mb-2">Premium Feature</h2>
        <p className="text-gray-600 mb-4">
          Video analysis is available for Premium subscribers. Upgrade to access this feature.
        </p>
        <button className="btn-primary">Upgrade to Premium</button>
      </div>
    )
  }

  return (
    <div className="space-y-lg animate-fade-in">
      <div className="card">
        <h2 className="text-2xl font-semibold text-primary mb-4">Video Analysis & Feedback</h2>
        <p className="text-gray-600 mb-6">
          Upload your driving videos to receive detailed AI-powered analysis and personalized feedback.
        </p>

        {uploadStatus === 'idle' && (
          <div
            className={`border-2 border-dashed ${
              dragOver ? 'border-accent bg-accent/5' : 'border-gray-300'
            } rounded-lg p-8 text-center transition-colors duration-200`}
            onDragOver={(e) => {
              e.preventDefault()
              setDragOver(true)
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-primary mb-2">Upload Driving Video</h3>
            <p className="text-gray-600 mb-4">
              Drag and drop your video file here, or click to browse
            </p>
            <input
              type="file"
              accept="video/*"
              onChange={handleFileInput}
              className="hidden"
              id="video-upload"
            />
            <label htmlFor="video-upload" className="btn-primary cursor-pointer inline-block">
              Choose File
            </label>
            <p className="text-sm text-gray-500 mt-2">
              Supported formats: MP4, AVI, MOV (Max 100MB)
            </p>
          </div>
        )}

        {uploadStatus === 'uploading' && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
            <h3 className="text-lg font-medium text-primary mb-2">Uploading Video...</h3>
            <p className="text-gray-600">Please wait while we upload your video</p>
          </div>
        )}

        {uploadStatus === 'analyzing' && (
          <div className="text-center py-8">
            <div className="animate-pulse">
              <div className="h-12 w-12 bg-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                <Play className="h-6 w-6 text-white" />
              </div>
            </div>
            <h3 className="text-lg font-medium text-primary mb-2">Analyzing Your Driving...</h3>
            <p className="text-gray-600">Our AI is reviewing your video for insights</p>
            <div className="w-64 bg-gray-200 rounded-full h-2 mx-auto mt-4">
              <div className="bg-accent h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
            </div>
          </div>
        )}

        {uploadStatus === 'complete' && analysisResult && (
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="h-6 w-6" />
              <span className="font-semibold">Analysis Complete!</span>
            </div>

            {/* Overall Score */}
            <div className="card bg-gradient-to-r from-accent/10 to-primary/10">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-primary">Overall Driving Score</h3>
                  <p className="text-gray-600">Based on multiple safety and skill factors</p>
                </div>
                <div className="text-4xl font-bold text-accent">{analysisResult.overallScore}/100</div>
              </div>
            </div>

            {/* Strengths and Improvements */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card border border-green-200 bg-green-50">
                <h4 className="text-lg font-semibold text-green-800 mb-3 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Strengths
                </h4>
                <ul className="space-y-2">
                  {analysisResult.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-green-700">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card border border-amber-200 bg-amber-50">
                <h4 className="text-lg font-semibold text-amber-800 mb-3 flex items-center">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  Areas for Improvement
                </h4>
                <ul className="space-y-2">
                  {analysisResult.improvements.map((improvement, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-amber-700">{improvement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Technical Metrics */}
            <div className="card">
              <h4 className="text-lg font-semibold text-primary mb-4">Technical Metrics</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(analysisResult.technicalMetrics).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="text-2xl font-bold text-accent">{value}</div>
                    <div className="text-sm text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="card">
              <h4 className="text-lg font-semibold text-primary mb-4">Personalized Recommendations</h4>
              <ul className="space-y-3">
                {analysisResult.recommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-accent text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-gray-700">{recommendation}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => {
                  setUploadStatus('idle')
                  setAnalysisResult(null)
                }}
                className="btn-secondary"
              >
                Analyze Another Video
              </button>
              <button className="btn-primary">
                Practice Recommended Drills
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default VideoAnalysis