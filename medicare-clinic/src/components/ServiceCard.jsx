import './ServiceCard.css'

export default function ServiceCard({ service }) {
  const { icon, name, description } = service

  return (
    <div className="service-card">
      <div className="svc-icon">{icon}</div>
      <h3 className="svc-name">{name}</h3>
      <p className="svc-desc">{description}</p>
    </div>
  )
}