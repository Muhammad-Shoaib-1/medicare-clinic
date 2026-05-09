import { useState, useEffect } from 'react'
import './Contact.css'

const initialMsg = { name: '', email: '', phone: '', message: '' }

export default function Contact() {
  // useState — contact form fields
  const [form, setForm] = useState(initialMsg)

  // useState — tracks if contact form was submitted
  const [sent, setSent] = useState(false)

  // useState — validation errors
  const [errors, setErrors] = useState({})

  // useEffect — scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.name)    errs.name    = 'Name is required'
    if (!form.email)   errs.email   = 'Email is required'
    if (!form.message) errs.message = 'Message cannot be empty'
    return errs
  }

  const handleSubmit = () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSent(true)
  }

  const infoCards = [
    { icon: '📍', label: 'Address',   value: '12 Health Avenue, Model Town', sub: 'Lahore, Punjab, Pakistan' },
    { icon: '📞', label: 'Phone',     value: '+92-42-111-222-333',           sub: 'Mon–Sat, 8 AM – 9 PM' },
    { icon: '🚨', label: 'Emergency', value: '1122',                         sub: 'Available 24 / 7, all days' },
    { icon: '✉️', label: 'Email',     value: 'hello@medicareclinic.pk',      sub: 'We reply within 2 hours' },
  ]

  return (
    <div className="contact-page">

      {/* Page Hero */}
      <div className="page-hero">
        <h1>Contact Us</h1>
        <p>We're here for you 24 / 7. Reach out anytime.</p>
      </div>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">

            {/* ── Left Column — Info + Map ── */}
            <div className="contact-info">
              <h2 className="contact-heading">Get in Touch</h2>
              <p className="contact-intro">
                Whether you have a question, need directions, or want to speak with our team —
                we're always ready to help.
              </p>

              {/* Info cards */}
              <div className="info-cards">
                {infoCards.map(card => (
                  <div className="info-card" key={card.label}>
                    <div className="info-icon">{card.icon}</div>
                    <div>
                      <div className="info-label">{card.label}</div>
                      <div className="info-value">{card.value}</div>
                      <div className="info-sub">{card.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="map-placeholder">
                <span className="map-icon">🗺️</span>
                <span className="map-title">Google Maps</span>
                <span className="map-sub">12 Health Avenue, Model Town, Lahore</span>
              </div>
            </div>

            {/* ── Right Column — Contact Form ── */}
            <div className="contact-form-card">

              {/* Ternary — show form OR success message */}
              {sent ? (
                <div className="sent-confirmation">
                  <div className="sent-icon">💌</div>
                  <h3>Message Sent!</h3>
                  <p>Thank you, <strong>{form.name}</strong>! We've received your message and will get back to you within 2 hours.</p>
                  <button
                    className="btn-send-another"
                    onClick={() => { setSent(false); setForm(initialMsg) }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="form-heading">💬 Send a Message</h2>

                  <div className="contact-form">

                    <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
                      <label htmlFor="c-name">Your Name *</label>
                      <input
                        id="c-name"
                        name="name"
                        type="text"
                        placeholder="Full name"
                        value={form.name}
                        onChange={handleChange}
                      />
                      {errors.name && <span className="error-msg">{errors.name}</span>}
                    </div>

                    <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                      <label htmlFor="c-email">Email Address *</label>
                      <input
                        id="c-email"
                        name="email"
                        type="email"
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={handleChange}
                      />
                      {errors.email && <span className="error-msg">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="c-phone">Phone <span className="optional">(optional)</span></label>
                      <input
                        id="c-phone"
                        name="phone"
                        type="tel"
                        placeholder="+92 300 0000000"
                        value={form.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className={`form-group ${errors.message ? 'has-error' : ''}`}>
                      <label htmlFor="c-message">Message *</label>
                      <textarea
                        id="c-message"
                        name="message"
                        placeholder="How can we help you?"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                      />
                      {errors.message && <span className="error-msg">{errors.message}</span>}
                    </div>

                    <button className="btn-submit" onClick={handleSubmit}>
                      Send Message →
                    </button>

                  </div>
                </>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}