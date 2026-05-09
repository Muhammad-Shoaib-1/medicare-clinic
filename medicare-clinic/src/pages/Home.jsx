import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import DoctorCard from '../components/DoctorCard'
import Testimonials from '../components/Testimonials'
import doctors from '../data/doctors'
import './Home.css'

export default function Home() {
  const navigate = useNavigate()

  // useEffect — scroll to top when page mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Show only top-rated doctors on the home page
  const featuredDoctors = doctors.filter(d => d.rating >= 4.9).slice(0, 4)

  return (
    <div className="home-page">

      {/* Hero + Specialty chips */}
      <Hero />

      {/* Stats */}
      <Stats />

      {/* Featured Doctors */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Team</span>
            <h2 className="section-title">Featured Doctors</h2>
            <p className="section-sub">
              Meet our top-rated specialists dedicated to delivering the best care possible.
            </p>
          </div>

          <div className="grid-4">
            {featuredDoctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>

          <div className="view-all-wrap">
            <button className="btn-primary" onClick={() => navigate('/doctors')}>
              View All Doctors →
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Banner */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Take Care of Your Health?</h2>
          <p>Book an appointment with one of our specialists today. It only takes 2 minutes.</p>
          <button className="btn-cta" onClick={() => navigate('/appointments')}>
            📅 Book an Appointment
          </button>
        </div>
      </section>

    </div>
  )
}