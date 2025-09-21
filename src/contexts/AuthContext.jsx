import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext({})

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('drivepro_user')
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser(userData)
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate login
    const userData = {
      userId: 'user_' + Math.random().toString(36).substr(2, 9),
      email,
      subscriptionTier: 'basic', // default to basic
      preferences: {},
      progressData: {
        videoAnalyses: 0,
        drillsCompleted: 0,
        simulatorSessions: 0,
        totalScore: 0
      }
    }
    
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('drivepro_user', JSON.stringify(userData))
    return userData
  }

  const signup = async (email, password, name) => {
    // Simulate signup
    const userData = {
      userId: 'user_' + Math.random().toString(36).substr(2, 9),
      email,
      name,
      subscriptionTier: 'basic',
      preferences: {},
      progressData: {
        videoAnalyses: 0,
        drillsCompleted: 0,
        simulatorSessions: 0,
        totalScore: 0
      }
    }
    
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('drivepro_user', JSON.stringify(userData))
    return userData
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('drivepro_user')
  }

  const updateSubscription = (tier) => {
    const updatedUser = { ...user, subscriptionTier: tier }
    setUser(updatedUser)
    localStorage.setItem('drivepro_user', JSON.stringify(updatedUser))
  }

  const updateProgress = (updates) => {
    const updatedUser = {
      ...user,
      progressData: { ...user.progressData, ...updates }
    }
    setUser(updatedUser)
    localStorage.setItem('drivepro_user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    signup,
    logout,
    updateSubscription,
    updateProgress
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}