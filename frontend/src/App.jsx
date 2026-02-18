import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import Login from './components/Login'
import Dashboard from './components/Dashboard'

export default function App() {
  const user = useSelector((s) => s.user)
  const [isLoggedIn, setIsLoggedIn] = useState(!!user?.studentId)

  useEffect(() => {
    setIsLoggedIn(!!user?.studentId && user.studentId !== undefined)
  }, [user?.studentId])

  if (!isLoggedIn) {
    return <Login />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🎓</span>
            <h1 className="text-4xl font-bold text-gray-800">
              Personalized Learning Platform
            </h1>
          </div>
          <p className="text-gray-600">Powered by AI • Personalized paths for every learner</p>
        </div>

        {/* Main Content */}
        <Dashboard />
      </div>
    </div>
  )
}
