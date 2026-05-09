import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import doctors from '../data/doctors'
import './Appointments.css'

const timeSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
]

// Initial empty form state
const initialForm = {
  doctor: '',
  date: '',
  time: '',
  name: '',
  phone: '',
  reason: '',
}

export default function Appointments() {
  const navigate = useNavigate()

  // useState — form field values
  const [form, setForm] = useState(initialForm)

  // useState — whether form has been submitted (drives ternary)
  const [submitted, setSubmitted] = useState(false)

  // useState — inline validation errors
  const [errors, setErrors] = useState({})

  // useEffect — scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Generic change handler for all inputs / selects / textareas
  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    // Clear error for this field as user types
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  // Validate required fields
  const validate = () => {
    const required = { doctor: 'Please select a doctor', date: 'Please choose a date', time: 'Please choose a time slot', name: 'Patient name is required', phone: 'Phone number is required' }
    const newErrors = {}
    Object.entries(required).forEach(([field, msg]) => {
      if (!form[field]) newErrors[field] = msg
    })
    return newErrors
  }

  const handleSubmit = () => {
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setSubmitted(true)  // triggers ternary to show confirmation
  }

  const handleReset = () => {
    setForm(initialForm)
    setErrors({})
    setSubmitted(false)
  }

  // Today's date string for min date attribute
  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="appointments-page">

      {/* Page Hero */}
      <div className="page-hero">
        <h1>Book an Appointment</h1>
        <p>Schedule your visit in minutes. We'll confirm within 24 hours.</p>
      </div>

      <section className="appt-section">
        <div className="container">

          {/* Ternary — show form OR confirmation based on submitted state */}
          {submitted ? (

            // ── CONFIRMATION VIEW ──
            <div className="confirmation-card">
              <div className="confirm-icon">✅</div>
              <h2 className="confirm-title">Appointment Confirmed!</h2>
              <p className="confirm-text">
                Thank you, <strong>{form.name}</strong>! Your appointment with{' '}
                <strong>{form.doctor}</strong> is booked for{' '}
                <strong>{form.date}</strong> at <strong>{form.time}</strong>.
                A reminder will be sent to <strong>{form.phone}</strong>.
              </p>
              <div className="confirm-actions">
                <button className="btn-book-another" onClick={handleReset}>
                  Book Another Appointment
                </button>
                <button className="btn-go-home" onClick={() => navigate('/')}>
                  Back to Home
                </button>
              </div>
            </div>

          ) : (

            // ── BOOKING FORM VIEW ──
            <div className="form-layout">

              {/* Left — Info panel */}
              <div className="appt-info">
                <h3>Why Book With Us?</h3>
                {[
                  { icon: '⚡', title: 'Quick Confirmation',  desc: 'Receive a confirmation call within 2 hours of booking.' },
                  { icon: '🔄', title: 'Easy Rescheduling',   desc: 'Need to change your slot? Call us anytime, no hassle.' },
                  { icon: '🔒', title: 'Private & Secure',    desc: 'Your personal details are always kept confidential.' },
                  { icon: '💊', title: 'Pre-visit Guidance',  desc: "We'll tell you exactly how to prepare for your visit." },
                ].map((item, i) => (
                  <div className="info-item" key={i}>
                    <div className="info-item-icon">{item.icon}</div>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right — Form */}
              <div className="appt-form-card">
                <h2 className="form-heading">📋 Appointment Details</h2>

                <div className="form-grid">

                  {/* Select Doctor */}
                  <div className={`form-group ${errors.doctor ? 'has-error' : ''}`}>
                    <label htmlFor="doctor">Select Doctor *</label>
                    <select id="doctor" name="doctor" value={form.doctor} onChange={handleChange}>
                      <option value="">— Choose a doctor —</option>
                      {doctors.map(d => (
                        <option key={d.id} value={d.name}>
                          {d.name} ({d.specialty})
                        </option>
                      ))}
                    </select>
                    {errors.doctor && <span className="error-msg">{errors.doctor}</span>}
                  </div>

                  {/* Date */}
                  <div className={`form-group ${errors.date ? 'has-error' : ''}`}>
                    <label htmlFor="date">Preferred Date *</label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      min={today}
                    />
                    {errors.date && <span className="error-msg">{errors.date}</span>}
                  </div>

                  {/* Time Slot */}
                  <div className={`form-group ${errors.time ? 'has-error' : ''}`}>
                    <label htmlFor="time">Time Slot *</label>
                    <select id="time" name="time" value={form.time} onChange={handleChange}>
                      <option value="">— Choose a time —</option>
                      {timeSlots.map(slot => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                    {errors.time && <span className="error-msg">{errors.time}</span>}
                  </div>

                  {/* Patient Name */}
                  <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
                    <label htmlFor="name">Patient Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Full name"
                      value={form.name}
                      onChange={handleChange}
                    />
                    {errors.name && <span className="error-msg">{errors.name}</span>}
                  </div>

                  {/* Phone */}
                  <div className={`form-group full ${errors.phone ? 'has-error' : ''}`}>
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+92 300 1234567"
                      value={form.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && <span className="error-msg">{errors.phone}</span>}
                  </div>

                  {/* Reason */}
                  <div className="form-group full">
                    <label htmlFor="reason">Reason for Visit <span className="optional">(optional)</span></label>
                    <textarea
                      id="reason"
                      name="reason"
                      placeholder="Briefly describe your symptoms or reason for the visit..."
                      value={form.reason}
                      onChange={handleChange}
                      rows={4}
                    />
                  </div>

                </div>

                <button className="btn-submit" onClick={handleSubmit}>
                  Confirm Appointment →
                </button>
              </div>

            </div>
          )}

        </div>
      </section>
    </div>
  )
}