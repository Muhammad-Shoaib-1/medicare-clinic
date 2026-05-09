import { NavLink } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-inner">

        {/* Logo */}
        <NavLink to="/" className="logo">
          <div className="logo-icon">🏥</div>
          <span className="logo-text">Medi<span className="logo-accent">Care</span></span>
        </NavLink>

        {/* Nav Links */}
        <div className="nav-links">
          <NavLink to="/"            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} end>Home</NavLink>
          <NavLink to="/doctors"     className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Doctors</NavLink>
          <NavLink to="/services"    className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Services</NavLink>
          <NavLink to="/appointments"className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Appointments</NavLink>
          <NavLink to="/contact"     className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink>
        </div>

        {/* Emergency Badge */}
        <div className="emergency-badge">
          🚨 Emergency: <strong>1122</strong>
        </div>

      </div>
    </nav>
  )
}