import { Modal } from 'react-bootstrap'

const statBar = (label, value) => (
  <div className="detail-stat-row" key={label}>
    <span className="detail-stat-label">{label}</span>
    <div className="detail-stat-track">
      <div className="detail-stat-fill" style={{ width: `${value}%` }} />
    </div>
    <span className="detail-stat-value">{value}</span>
  </div>
)

export default function PlayerDetailModal({ player, onClose }) {
  if (!player) return null
  const { name, team, nationality, flag, jerseyNumber, age, rating, position, pac, sho, pas, dri, def, phy, height, foot, value, contractUntil } = player
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2)

  return (
    <Modal show={!!player} onHide={onClose} centered contentClassName="fifa-modal">
      <Modal.Body>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Fermer">✕</button>

        <div className="detail-head">
          <div className="detail-avatar">{initials}</div>
          <div>
            <h3>{name}</h3>
            <p>{team} · {flag} {nationality}</p>
          </div>
          <div className="detail-rating">
            <span>{rating}</span>
            <small>{position}</small>
          </div>
        </div>

        <div className="detail-chip-row">
          <div className="detail-chip"><span>#{jerseyNumber}</span><small>Maillot</small></div>
          <div className="detail-chip"><span>{age}</span><small>Âge</small></div>
          <div className="detail-chip"><span>{height}</span><small>Taille</small></div>
          <div className="detail-chip"><span>{foot}</span><small>Pied</small></div>
          <div className="detail-chip"><span>{value}</span><small>Valeur</small></div>
          <div className="detail-chip"><span>{contractUntil}</span><small>Contrat</small></div>
        </div>

        <div className="detail-stats">
          {statBar('Vitesse', pac)}
          {statBar('Tir', sho)}
          {statBar('Passe', pas)}
          {statBar('Dribble', dri)}
          {statBar('Défense', def)}
          {statBar('Physique', phy)}
        </div>
      </Modal.Body>
    </Modal>
  )
}
