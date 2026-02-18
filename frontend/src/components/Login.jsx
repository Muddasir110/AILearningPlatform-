import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setStudent } from '../features/userSlice'

// Demo accounts from seeds
const DEMO_ACCOUNTS = {
  student: { studentId: 1, name: 'Alice Student', email: 'alice@example.com' },
  instructor: { studentId: 999, name: 'Bob Instructor', email: 'bob@example.com' },
}

export default function Login() {
  const dispatch = useDispatch()
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [userType, setUserType] = useState('student')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleDemoLogin = (type) => {
    const account = DEMO_ACCOUNTS[type]
    dispatch(setStudent(account))
  }

  const handleSignIn = (e) => {
    e.preventDefault()
    setError('')
    
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    // For demo: just login with default student or instructor
    if (userType === 'instructor') {
      dispatch(setStudent(DEMO_ACCOUNTS.instructor))
    } else {
      dispatch(setStudent(DEMO_ACCOUNTS.student))
    }
  }

  const handleSignUp = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    // Generate a unique studentId for new signup
    const newStudentId = Math.floor(Math.random() * 10000) + 100
    
    // Create user account (in real app, would send to backend)
    const newAccount = {
      studentId: newStudentId,
      name: name,
      email: email,
      type: userType
    }

    // Auto-login after signup
    dispatch(setStudent(newAccount))
    setSuccess(`Account created! Welcome ${name}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
            <span className="text-white text-3xl">🎓</span>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          AI Learning Platform
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Personalized learning paths powered by artificial intelligence
        </p>

        {/* Tab Toggle */}
        <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => {
              setIsSignUp(false)
              setError('')
              setSuccess('')
            }}
            className={`flex-1 py-2 rounded-md font-medium transition ${
              !isSignUp
                ? 'bg-white text-blue-600 shadow'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setIsSignUp(true)
              setError('')
              setSuccess('')
            }}
            className={`flex-1 py-2 rounded-md font-medium transition ${
              isSignUp
                ? 'bg-white text-blue-600 shadow'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg">
            {success}
          </div>
        )}

        {!isSignUp ? (
          // SIGN IN FORM
          <form onSubmit={handleSignIn} className="space-y-4 mb-6">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="remember" className="ml-2 text-sm text-gray-700">
                Remember me
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-2 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition"
            >
              Sign in
            </button>
          </form>
        ) : (
          // SIGN UP FORM
          <form onSubmit={handleSignUp} className="space-y-4 mb-6">
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            
            <select
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
            </select>

            <input
              type="password"
              placeholder="Password (min 6 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="flex items-center">
              <input
                type="checkbox"
                id="terms"
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="terms" className="ml-2 text-sm text-gray-700">
                I agree to the Terms of Service
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold py-2 rounded-lg hover:from-green-600 hover:to-emerald-700 transition"
            >
              Create Account
            </button>
          </form>
        )}

        {/* Divider */}
        <div className="flex items-center mb-6">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-3 text-sm text-gray-500">Or use Demo</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* Demo Account Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleDemoLogin('student')}
            className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium text-sm"
          >
            <span className="text-lg">👨‍🎓</span>
            <span>Student</span>
          </button>
          <button
            onClick={() => handleDemoLogin('instructor')}
            className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium text-sm"
          >
            <span className="text-lg">👨‍🏫</span>
            <span>Instructor</span>
          </button>
        </div>
      </div>
    </div>
  )
}
