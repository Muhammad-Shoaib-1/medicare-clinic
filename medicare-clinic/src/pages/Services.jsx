import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'
import services from '../data/services'
import './Services.css'

export default function Services() {
  const navigate = useNavigate()

  // useEffect — scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="services-page">

      {/* Page Hero */}
      <div className="page-hero">
        <h1>Our Services</h1>
        <p>Comprehensive medical services across multiple specialties — all under one roof.</p>
      </div>

      {/* Services Grid */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What We Offer</span>
            <h2 className="section-title">Medical Specialties</h2>
            <p className="section-sub">
              From routine check-ups to advanced surgical procedures, our specialists
              cover every aspect of your health.
            </p>
          </div>

          {/* Render service cards with map() and props */}
          <div className="grid-3">
            {services.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why MediCare</span>
            <h2 className="section-title">What Sets Us Apart</h2>
          </div>
          <div className="why-grid">
            {[
              { icon: '🏆', title: 'Award-Winning Care',    desc: 'Recognised nationally for clinical excellence and patient satisfaction.' },
              { icon: '🔬', title: 'Advanced Technology',   desc: 'State-of-the-art diagnostic equipment and modern treatment techniques.' },
              { icon: '🕐', title: '24/7 Availability',     desc: 'Emergency services and on-call doctors available around the clock.' },
              { icon: '💙', title: 'Patient-First Approach',desc: 'Every decision we make is guided by what is best for the patient.' },
            ].map((item, i) => (
              <div className="why-card" key={i}>
                <div className="why-icon">{item.icon}</div>
                <h3 className="why-title">{item.title}</h3>
                <p className="why-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div className="cta-content">
          <h2>Not Sure Which Service You Need?</h2>
          <p>Book a general consultation and our doctors will guide you to the right specialist.</p>
          <button className="btn-cta-white" onClick={() => navigate('/appointments')}>
            Book a Consultation →
          </button>
        </div>
      </section>

    </div>
  )
}