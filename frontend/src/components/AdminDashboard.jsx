import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function AdminDashboard({ user }) {
  const [stats, setStats] = useState(null)
  const [applications, setApplications] = useState([])
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    fetchStats()
    fetchApplications()
    fetchJobs()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/dashboard/stats', {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      setStats(response.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchApplications = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/applications', {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      setApplications(response.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchJobs = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/jobs', {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      setJobs(response.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleStatusUpdate = async (appId, status) => {
    try {
      await axios.put(`http://localhost:8080/api/applications/${appId}/status`, { status }, {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      fetchApplications()
    } catch (err) {
      console.error(err)
    }
  }

  const handleScreen = async (appId) => {
    try {
      await axios.post(`http://localhost:8080/api/screening/application/${appId}`, {}, {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      fetchApplications()
    } catch (err) {
      console.error(err)
    }
  }

  const getScoreBadgeClass = (score) => {
    if (score >= 70) return 'score-high'
    if (score >= 40) return 'score-medium'
    return 'score-low'
  }

  return (
    <div style={{ marginTop: '2rem' }}>
      <h1>Admin Dashboard</h1>

      {stats && (
        <div className="grid grid-3" style={{ margin: '2rem 0' }}>
          <div className="card stat-card">
            <h2>{stats.totalJobs}</h2>
            <p>Total Jobs</p>
          </div>
          <div className="card stat-card">
            <h2>{stats.totalCandidates}</h2>
            <p>Total Candidates</p>
          </div>
          <div className="card stat-card">
            <h2>{stats.totalApplications}</h2>
            <p>Total Applications</p>
          </div>
          <div className="card stat-card">
            <h2 style={{ color: '#16a34a' }}>{stats.shortlisted}</h2>
            <p>Shortlisted</p>
          </div>
          <div className="card stat-card">
            <h2 style={{ color: '#dc2626' }}>{stats.rejected}</h2>
            <p>Rejected</p>
          </div>
        </div>
      )}

      <div style={{ marginBottom: '2rem' }}>
        <h2>Applications</h2>
        <table>
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Job</th>
              <th>Status</th>
              <th>Score</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map(app => (
              <tr key={app.id}>
                <td>{app.candidate.fullName}</td>
                <td>{app.job.title}</td>
                <td>{app.status}</td>
                <td>
                  <span className={`score-badge ${getScoreBadgeClass(app.score)}`}>
                    {app.score || 'N/A'}
                  </span>
                </td>
                <td>
                  <button onClick={() => handleScreen(app.id)} style={{ marginRight: '0.5rem' }}>
                    Screen
                  </button>
                  <button onClick={() => handleStatusUpdate(app.id, 'SHORTLISTED')} style={{ marginRight: '0.5rem', backgroundColor: '#16a34a' }}>
                    Shortlist
                  </button>
                  <button onClick={() => handleStatusUpdate(app.id, 'REJECTED')} className="danger">
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <h2>Jobs <Link to="/jobs"><button style={{ marginLeft: '1rem' }}>Manage Jobs</button></Link></h2>
        <div className="grid grid-3">
          {jobs.slice(0, 3).map(job => (
            <div key={job.id} className="card">
              <h3>{job.title}</h3>
              <p style={{ color: '#64748b' }}>{job.description?.substring(0, 100)}...</p>
              <p>Min Experience: {job.minExperience} years</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
