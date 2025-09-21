import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user-123',
    email: 'driver@example.com',
    subscriptionTier: 'basic',
    progressData: {
      videosAnalyzed: 3,
      drillsCompleted: 12,
      simulatorSessions: 8,
      totalHours: 15.5
    },
    preferences: {
      notifications: true,
      difficulty: 'intermediate'
    }
  })

  const [practiceLogs, setPracticeLogs] = useState([
    {
      logId: 'log-1',
      userId: 'user-123',
      drillType: 'parallel-parking',
      timestamp: new Date('2024-01-15'),
      performanceMetrics: { score: 85, time: 120, attempts: 3 }
    },
    {
      logId: 'log-2',
      userId: 'user-123',
      drillType: 'lane-change',
      timestamp: new Date('2024-01-14'),
      performanceMetrics: { score: 92, time: 45, attempts: 2 }
    }
  ])

  const updateSubscription = (tier) => {
    setUser(prev => ({ ...prev, subscriptionTier: tier }))
  }

  const addPracticeLog = (log) => {
    setPracticeLogs(prev => [...prev, { ...log, logId: `log-${Date.now()}` }])
  }

  return (
    <UserContext.Provider value={{
      user,
      setUser,
      practiceLogs,
      addPracticeLog,
      updateSubscription
    }}>
      {children}
    </UserContext.Provider>
  )
}