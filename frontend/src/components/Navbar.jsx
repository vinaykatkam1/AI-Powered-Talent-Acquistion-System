import { Link } from 'react-router-dom'

function Navbar({ user, logout }) {
  return (
    <nav>
      <h1>🎯 AI Talent Acquisition</h1>
      <ul>
        {user.role === 'ADMIN' && (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/jobs">Jobs</Link></li>
          </>
        )}
        {user.role === 'CANDIDATE' && (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/profile">Profile</Link></li>
          </>
        )}
        <li><button onClick={logout} className="secondary">Logout</button></li>
      </ul>
    </nav>
  )
}

export default Navbar
