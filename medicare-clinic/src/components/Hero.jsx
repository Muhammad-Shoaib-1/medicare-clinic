import { useNavigate } from 'react-router-dom'
import './Hero.css'

const specialtyChips = [
  { icon: '❤️', label: 'Cardiology'     },
  { icon: '🦷', label: 'Dentistry'      },
  { icon: '👶', label: 'Pediatrics'     },
  { icon: '🧠', label: 'Neurology'      },
  { icon: '🦴', label: 'Orthopedics'    },
  { icon: '👁️', label: 'Ophthalmology'  },
]

export default function Hero() {
  const navigate = useNavigate()

  return (
    <>
      {/* Main Hero Banner */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">✦ Pakistan's Most Trusted Clinic</span>
          <h1>
            Your Health.<br />
            <span className="hero-highlight">Our Priority.</span>
          </h1>
          <p>
            Expert doctors. Compassionate care. State-of-the-art facilities.
            Experience healthcare the way it should be.
          </p>
          <div className="hero-actions">
            <button className="btn-hero-primary" onClick={() => navigate('/appointments')}>
              📅 Book an Appointment
            </button>
            <button className="btn-hero-outline" onClick={() => navigate('/doctors')}>
              Meet Our Doctors
            </button>
          </div>
        </div>
      </section>

      {/* Specialty Quick Links */}
      <div className="specialty-bar">
        <div className="specialty-chips">
          {specialtyChips.map(chip => (
            <div
              key={chip.label}
              className="specialty-chip"
              onClick={() => navigate('/services')}
            >
              <span>{chip.icon}</span>
              <span>{chip.label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}