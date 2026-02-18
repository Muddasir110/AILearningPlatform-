import React, { useEffect, useState } from 'react'
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'
import { useSelector, useDispatch } from 'react-redux'
import { setStudent } from '../features/userSlice'

const getDifficultyColor = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case 'easy':
      return 'bg-green-50 border-green-200 text-green-700'
    case 'medium':
      return 'bg-yellow-50 border-yellow-200 text-yellow-700'
    case 'hard':
      return 'bg-red-50 border-red-200 text-red-700'
    default:
      return 'bg-gray-50 border-gray-200 text-gray-700'
  }
}

const getDifficultyIcon = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case 'easy':
      return '⭐'
    case 'medium':
      return '⭐⭐'
    case 'hard':
      return '⭐⭐⭐'
    default:
      return '⭐'
  }
}

export default function Dashboard() {
  const dispatch = useDispatch()
  const student = useSelector((s) => s.user)
  const [recs, setRecs] = useState([])
  const [courses, setCourses] = useState([])
  const [search, setSearch] = useState('')
  const [enrolled, setEnrolled] = useState(new Set())

  useEffect(() => {
    fetch(`${API_BASE}/api/courses`)
      .then((r) => r.json())
      .then(setCourses)
      .catch(() => setCourses([]))

    fetch(`${API_BASE}/api/recommendations/${student.studentId}`)
      .then((r) => r.json())
      .then((data) => setRecs(data.recommendations || []))
      .catch(() => setRecs([]))
  }, [student.studentId])

  const handleLogout = () => {
    dispatch(setStudent({ studentId: null, name: null }))
  }

  const handleEnroll = (courseId) => {
    setEnrolled((prev) => new Set([...prev, courseId]))
  }

  const filteredCourses = courses.filter((c) =>
    c.title?.toLowerCase().includes(search.toLowerCase()) ||
    c.tags?.some((t) => t?.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="space-y-6">
      {/* Header with User Profile */}
      <div className="flex items-center justify-between bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg p-6 text-white shadow-lg">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-2xl">
            👨‍🎓
          </div>
          <div>
            <div className="text-sm opacity-90">Welcome back</div>
            <div className="text-2xl font-bold">{student.name}</div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="px-6 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition font-medium"
        >
          Sign out
        </button>
      </div>

      {/* Search Bar */}
      <div>
        <input
          type="text"
          placeholder="🔍 Search courses by name or tags..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Recommended Section */}
      <section className="bg-white rounded-lg p-6 shadow">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">⚡</span>
          <h2 className="text-xl font-bold text-gray-800">Recommended for You</h2>
          <span className="ml-auto text-sm text-gray-500">({recs.length} courses)</span>
        </div>

        {recs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recs.map((c) => (
              <div
                key={c.id}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition bg-white"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{c.title}</h3>
                    <div className="text-xs text-gray-500 mt-1">
                      {getDifficultyIcon(c.difficulty)} {c.difficulty}
                    </div>
                  </div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(
                      c.difficulty
                    )}`}
                  >
                    {c.difficulty}
                  </span>
                </div>

                {c.tags && c.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {c.tags.slice(0, 2).map((tag, i) => (
                      <span
                        key={i}
                        className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => handleEnroll(c.id)}
                  disabled={enrolled.has(c.id)}
                  className={`w-full py-2 rounded-lg font-medium text-sm transition ${
                    enrolled.has(c.id)
                      ? 'bg-green-100 text-green-700 cursor-default'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                  }`}
                >
                  {enrolled.has(c.id) ? '✓ Enrolled' : 'Enroll Now'}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">No recommendations yet.</div>
        )}
      </section>

      {/* All Courses Section */}
      <section className="bg-white rounded-lg p-6 shadow">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">📚</span>
          <h2 className="text-xl font-bold text-gray-800">All Courses</h2>
          <span className="ml-auto text-sm text-gray-500">({filteredCourses.length} courses)</span>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCourses.map((c) => (
              <div
                key={c.id}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition bg-white"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-800">{c.title}</h3>
                    <div className="text-xs text-gray-500 mt-1">
                      {getDifficultyIcon(c.difficulty)} {c.difficulty}
                    </div>
                  </div>
                  <span
                    className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(
                      c.difficulty
                    )}`}
                  >
                    {c.difficulty}
                  </span>
                </div>

                {c.tags && c.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {c.tags.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => handleEnroll(c.id)}
                  disabled={enrolled.has(c.id)}
                  className={`w-full py-2 rounded-lg font-medium text-sm transition ${
                    enrolled.has(c.id)
                      ? 'bg-green-100 text-green-700 cursor-default'
                      : 'bg-indigo-500 text-white hover:bg-indigo-600'
                  }`}
                >
                  {enrolled.has(c.id) ? '✓ Enrolled' : 'Enroll'}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">No courses found matching your search.</div>
        )}
      </section>
    </div>
  )
}
