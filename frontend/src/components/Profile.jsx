import { useState, useEffect } from 'react'
import axios from 'axios'

function Profile({ user }) {
  const [profile, setProfile] = useState(null)
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    education: '',
    yearsOfExperience: '',
    skills: ''
  })
  const [resume, setResume] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)

  useEffect(() => {
    fetchProfile()
    fetchResume()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/candidates/${user.candidateId}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      setProfile(response.data)
      setFormData(response.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchResume = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/resumes/candidate/${user.candidateId}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      setResume(response.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleProfileUpdate = async (e) => {
    e.preventDefault()
    try {
      await axios.put(`http://localhost:8080/api/candidates/${user.candidateId}`, formData, {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      fetchProfile()
      alert('Profile updated successfully!')
    } catch (err) {
      console.error(err)
    }
  }

  const handleResumeUpload = async (e) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append('file', selectedFile)
    try {
      await axios.post(`http://localhost:8080/api/resumes/upload/${user.candidateId}`, formData, {
        headers: {
          Authorization: `Bearer ${user.token}`,
          'Content-Type': 'multipart/form-data'
        }
      })
      fetchResume()
      alert('Resume uploaded successfully!')
    } catch (err) {
      console.error(err)
    }
  }

  if (!profile) return <div>Loading...</div>

  return (
    <div style={{ marginTop: '2rem' }}>
      <h1>My Profile</h1>

      <div className="grid grid-2" style={{ marginTop: '2rem' }}>
        <div className="card">
          <h2>Personal Information</h2>
          <form onSubmit={handleProfileUpdate}>
            <input
              placeholder="Full Name"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            />
            <input
              placeholder="Phone"
              value={formData.phone || ''}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
            <input
              placeholder="Address"
              value={formData.address || ''}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
            <input
              placeholder="Education"
              value={formData.education || ''}
              onChange={(e) => setFormData({ ...formData, education: e.target.value })}
            />
            <input
              type="number"
              placeholder="Years of Experience"
              value={formData.yearsOfExperience || ''}
              onChange={(e) => setFormData({ ...formData, yearsOfExperience: e.target.value })}
            />
            <textarea
              placeholder="Skills (comma separated)"
              rows={3}
              value={formData.skills || ''}
              onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
            />
            <button type="submit">Update Profile</button>
          </form>
        </div>

        <div className="card">
          <h2>Resume</h2>
          {resume && (
            <div style={{ marginBottom: '1rem' }}>
              <p><strong>Current Resume:</strong> {resume.fileName}</p>
            </div>
          )}
          <form onSubmit={handleResumeUpload}>
            <input
              type="file"
              accept=".pdf,.docx"
              onChange={(e) => setSelectedFile(e.target.files[0])}
            />
            <button type="submit" style={{ marginTop: '1rem' }}>
              Upload Resume
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Profile
