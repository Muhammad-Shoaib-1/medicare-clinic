import './DoctorCard.css'

// Generates initials from the doctor's name for the avatar fallback
function getInitials(name) {
  return name
    .replace('Dr. ', '')
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
}

export default function DoctorCard({ doctor }) {
  const { name, specialty, experience, rating, image, isAvailableToday } = doctor

  return (
    <div className="doctor-card">

      {/* Avatar */}
      <div className="doc-avatar">
        {image
          ? <img src={image} alt={name} className="doc-img" />
          : <div className="doc-initials">{getInitials(name)}</div>
        }

        {/* && — only renders when isAvailableToday is true */}
        {isAvailableToday && (
          <span className="available-badge">
            <span className="available-dot"></span> Available Today
          </span>
        )}
      </div>

      {/* Info */}
      <div className="doc-body">
        <h3 className="doc-name">{name}</h3>
        <p className="doc-specialty">{specialty}</p>
        <div className="doc-meta">
          <span className="doc-exp">🩺 {experience} yrs exp.</span>
          <span className="doc-rating">⭐ {rating}</span>
        </div>
      </div>

    </div>
  )
}