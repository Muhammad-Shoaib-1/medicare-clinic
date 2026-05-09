import { NavLink } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">

        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">🏥 MediCare Clinic</div>
          <p className="footer-desc">
            Your health is our highest priority. Providing world-class medical
            care with compassion and expertise since 2009.
          </p>
          <div className="footer-emergency">🚨 Emergency: 1122</div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/doctors">Doctors</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/appointments">Appointments</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        {/* Specialties */}
        <div className="footer-col">
          <h4>Specialties</h4>
          <span>Cardiology</span>
          <span>Dentistry</span>
          <span>Pediatrics</span>
          <span>Neurology</span>
          <span>Orthopedics</span>
          <span>Ophthalmology</span>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <span>📍 12 Health Avenue, Model Town</span>
          <span>Lahore, Punjab, Pakistan</span>
          <span>📞 +92-42-111-222-333</span>
          <span>✉️ hello@medicareclinic.pk</span>
          <span>🕐 Mon–Sat: 8 AM – 9 PM</span>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <span>© 2025 MediCare Clinic. All rights reserved.</span>
        <span>Your Health. Our Priority.</span>
      </div>
    </footer>
  )
}