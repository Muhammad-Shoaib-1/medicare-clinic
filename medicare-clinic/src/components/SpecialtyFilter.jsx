import './SpecialtyFilter.css'

const specialties = ['All', 'Cardiology', 'Dentistry', 'Pediatrics', 'Neurology', 'Orthopedics']

// Props: activeFilter (string), onFilterChange (function)
export default function SpecialtyFilter({ activeFilter, onFilterChange }) {
  return (
    <div className="filter-bar">
      {specialties.map(specialty => (
        <button
          key={specialty}
          className={`filter-btn ${activeFilter === specialty ? 'active' : ''}`}
          onClick={() => onFilterChange(specialty)}
        >
          {specialty}
        </button>
      ))}
    </div>
  )
}