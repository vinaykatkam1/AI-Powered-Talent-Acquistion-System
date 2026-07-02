import { useState, useEffect } from 'react'
import axios from 'axios'

function CandidateDashboard({ user }) {
  const [jobs, setJobs] = useState([])
  const [applications, setApplications] = useState([])

  useEffect(() => {
    fetchJobs()
    fetchApplications()
  }, [])

  const fetchJobs = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/jobs/active', {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      setJobs(response.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchApplications = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/applications/candidate/${user.candidateId}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      setApplications(response.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleApply = async (jobId) => {
    try {
      await axios.post('http://localhost:8080/api/applications/apply', {
        candidateId: user.candidateId, jobId }, {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      fetchApplications()
      fetchJobs()
    } catch (err) {
      alert('Application submitted successfully!')
    }
  }

  const hasApplied = (jobId) => {
    return applications.some(app => app.job.id === jobId)
  }

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'SHORTLISTED': return 'score-high'
      case 'REJECTED': return 'score-low'
      default: return 'score-medium'
    }
  }

  return (
    <div style={{ marginTop: '2rem' }}>
      <h1>Candidate Dashboard</h1>

      <div style={{ marginBottom: '3rem' }}>
        <h2>My Applications</h2>
        <table>
          <thead>
            <tr>
              <th>Job</th>
              <th>Applied Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.map(app => (
              <tr key={app.id}>
                <td>{app.job.title}</td>
                <td>{new Date(app.appliedDate).toLocaleDateString()}</td>
                <td><span className={`score-badge ${getStatusBadgeClass(app.status)}`}>{app.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <h2>Available Jobs</h2>
        <div className="grid grid-2">
          {jobs.map(job => (
            <div key={job.id} className="card">
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <p><strong>Required Skills:</strong> {job.requiredSkills}</p>
              <p><strong>Min Experience:</strong> {job.minExperience} years</p>
              <button
                onClick={() => handleApply(job.id)}
                disabled={hasApplied(job.id)}
                style={{ marginTop: '1rem' }}
              >
                {hasApplied(job.id) ? 'Applied' : 'Apply Now'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CandidateDashboard
