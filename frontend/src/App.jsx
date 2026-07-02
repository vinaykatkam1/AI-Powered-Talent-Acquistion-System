import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import AdminDashboard from './components/AdminDashboard'
import CandidateDashboard from './components/CandidateDashboard'
import JobManagement from './components/JobManagement'
import Profile from './components/Profile'
import Navbar from './components/Navbar'

function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const role = localStorage.getItem('role')
    const userId = localStorage.getItem('userId')
    const candidateId = localStorage.getItem('candidateId')
    if (token && role) {
      setUser({ token, role, userId, candidateId })
    }
  }, [])

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    localStorage.removeItem('userId')
    localStorage.removeItem('candidateId')
    setUser(null)
  }

  return (
    <Router>
      {user && <Navbar user={user} logout={logout} />}
      <div className="container">
        <Routes>
          <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!user ? <Register setUser={setUser} /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={user ? (
            user.role === 'ADMIN' ? <AdminDashboard user={user} /> : <CandidateDashboard user={user} />
          ) : <Navigate to="/login" />} />
          <Route path="/jobs" element={user && user.role === 'ADMIN' ? <JobManagement user={user} /> : <Navigate to="/login" />} />
          <Route path="/profile" element={user ? <Profile user={user} /> : <Navigate to="/login" />} />
          <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
