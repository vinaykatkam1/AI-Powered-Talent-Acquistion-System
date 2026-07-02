import { useState, useEffect } from 'react'
import axios from 'axios'

function JobManagement({ user }) {
  const [jobs, setJobs] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingJob, setEditingJob] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requiredSkills: '',
    minExperience: '',
    isActive: true
  })

  useEffect(() => {
    fetchJobs()
  }, [])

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

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingJob) {
        await axios.put(`http://localhost:8080/api/jobs/${editingJob.id}`, formData, {
          headers: { Authorization: `Bearer ${user.token}` }
        })
      } else {
        await axios.post('http://localhost:8080/api/jobs', formData, {
          headers: { Authorization: `Bearer ${user.token}` }
        })
      }
      setShowForm(false)
      setEditingJob(null)
      setFormData({ title: '', description: '', requiredSkills: '', minExperience: '', isActive: true })
      fetchJobs()
    } catch (err) {
      console.error(err)
    }
  }

  const handleEdit = (job) => {
    setEditingJob(job)
    setFormData(job)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await axios.delete(`http://localhost:8080/api/jobs/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        })
        fetchJobs()
      } catch (err) {
        console.error(err)
      }
    }
  }

  return (
    <div style={{ marginTop: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Job Management</h1>
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Job'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <h2>{editingJob ? 'Edit Job' : 'Create Job'}</h2>
          <form onSubmit={handleSubmit}>
            <input
              placeholder="Job Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
            <textarea
              placeholder="Job Description"
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
            <input
              placeholder="Required Skills (comma separated)"
              value={formData.requiredSkills}
              onChange={(e) => setFormData({ ...formData, requiredSkills: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Minimum Experience (years)"
              value={formData.minExperience}
              onChange={(e) => setFormData({ ...formData, minExperience: e.target.value })}
              required
            />
            <button type="submit">
              {editingJob ? 'Update Job' : 'Create Job'}
            </button>
          </form>
        </div>
      )}

      <div style={{ marginTop: '2rem' }}>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job.id}>
                <td>{job.title}</td>
                <td>{job.description?.substring(0, 50)}...</td>
                <td>{job.isActive ? 'Yes' : 'No'}</td>
                <td>
                  <button onClick={() => handleEdit(job)} style={{ marginRight: '0.5rem' }}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(job.id)} className="danger">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default JobManagement
