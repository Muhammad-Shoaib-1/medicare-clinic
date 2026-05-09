import testimonials from '../data/testimonials'
import './Testimonials.css'

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">What Our Patients Say</h2>
          <p className="section-sub">
            Real stories from people who trusted us with their health.
          </p>
        </div>

        <div className="testi-grid">
          {testimonials.map(t => (
            <div className="testi-card" key={t.id}>
              <div className="testi-stars">
                {'⭐'.repeat(t.rating)}
              </div>
              <p className="testi-text">"{t.text}"</p>
              <div className="testi-footer">
                <div className="testi-avatar">
                  {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}