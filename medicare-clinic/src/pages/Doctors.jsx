import { useState, useEffect } from 'react'
import DoctorCard from '../components/DoctorCard'
import SpecialtyFilter from '../components/SpecialtyFilter'
import doctors from '../data/doctors'
import './Doctors.css'

export default function Doctors() {
  // useState — tracks which specialty filter is active
  const [activeFilter, setActiveFilter] = useState('All')

  // useEffect — scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Filter doctors based on active specialty
  const filteredDoctors = activeFilter === 'All'
    ? doctors
    : doctors.filter(d => d.specialty === activeFilter)

  return (
    <div className="doctors-page">

      {/* Page Hero */}
      <div className="page-hero">
        <h1>Our Doctors</h1>
        <p>Meet our team of experienced specialists committed to your wellbeing.</p>
      </div>

      <section className="doctors-section">
        <div className="container">

          {/* Specialty Filter — useState passed as props */}
          <SpecialtyFilter
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />

          {/* Doctor count info */}
          <p className="result-count">
            Showing <strong>{filteredDoctors.length}</strong> doctor{filteredDoctors.length !== 1 ? 's' : ''}
            {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}
          </p>

          {/* Render doctors with map() */}
          {filteredDoctors.length > 0 ? (
            <div className="grid-4">
              {filteredDoctors.map(doctor => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span>🔍</span>
              <p>No doctors found for <strong>{activeFilter}</strong>.</p>
            </div>
          )}

        </div>
      </section>
    </div>
  )
}