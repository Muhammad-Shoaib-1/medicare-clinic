import './Stats.css'

const statsData = [
  { num: '50+',  label: 'Expert Doctors'  },
  { num: '20k+', label: 'Happy Patients'  },
  { num: '15+',  label: 'Years of Care'   },
  { num: '6',    label: 'Specialties'     },
]

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="stats-grid">
        {statsData.map((stat, i) => (
          <div className="stat-item" key={i}>
            <div className="stat-num">{stat.num}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}