import { Card } from 'react-bootstrap'

export default function PlayerCard({ player, isFavorite, onToggleFavorite, onSelect }) {
  const { name, team, nationality, flag, jerseyNumber, age, rating, position, pac, sho, pas, dri, def, phy } = player
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2)

  return (
    <Card className="player-card">
      <button
        type="button"
        className={`fav-btn ${isFavorite ? 'active' : ''}`}
        onClick={() => onToggleFavorite(player.id)}
        aria-label="Ajouter aux favoris"
      >
        {isFavorite ? '★' : '☆'}
      </button>

      <div className="player-card-top">
        <div className="player-rating-block">
          <span className="player-rating">{rating}</span>
          <span className="player-position">{position}</span>
        </div>
        <span className="player-flag">{flag}</span>
      </div>

      <div className="player-avatar">{initials}</div>

      <Card.Body>
        <Card.Title className="player-name">{name}</Card.Title>
        <p className="player-team">{team} · {nationality}</p>

        <div className="player-divider" />

        <div className="player-stats">
          <div className="stat"><b>{pac}</b><span>PAC</span></div>
          <div className="stat"><b>{sho}</b><span>SHO</span></div>
          <div className="stat"><b>{pas}</b><span>PAS</span></div>
          <div className="stat"><b>{dri}</b><span>DRI</span></div>
          <div className="stat"><b>{def}</b><span>DEF</span></div>
          <div className="stat"><b>{phy}</b><span>PHY</span></div>
        </div>

        <div className="player-footer-row">
          <span className="jersey-badge">#{jerseyNumber}</span>
          <span>{age} ans</span>
        </div>

        <button type="button" className="profile-btn" onClick={() => onSelect(player)}>
          Voir le profil
        </button>
      </Card.Body>
    </Card>
  )
}
