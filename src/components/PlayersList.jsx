import { useState } from 'react'
import { Row, Col } from 'react-bootstrap'
import PlayerCard from './PlayerCard.jsx'
import PlayerDetailModal from './PlayerDetailModal.jsx'

const groupOf = (position) => {
  if (position === 'GK') return 'GK'
  if (['CB', 'RB', 'LB'].includes(position)) return 'DEF'
  if (['CM', 'CDM', 'CAM'].includes(position)) return 'MID'
  return 'FW'
}

const filters = [
  { key: 'ALL', label: 'Tous' },
  { key: 'GK', label: 'Gardiens' },
  { key: 'DEF', label: 'Défense' },
  { key: 'MID', label: 'Milieu' },
  { key: 'FW', label: 'Attaque' },
]

export default function PlayersList({ players, favorites, onToggleFavorite }) {
  const [activeFilter, setActiveFilter] = useState('ALL')
  const [selectedPlayer, setSelectedPlayer] = useState(null)

  const visible = activeFilter === 'ALL'
    ? players
    : players.filter(p => groupOf(p.position) === activeFilter)

  return (
    <>
      <div className="filter-row">
        {filters.map(f => (
          <button
            key={f.key}
            type="button"
            className={`filter-btn ${activeFilter === f.key ? 'active' : ''}`}
            onClick={() => setActiveFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <Row className="g-4">
        {visible.map(player => (
          <Col key={player.id} className="player-col" xs={6} sm={4} md={3} lg={2}>
            <PlayerCard
              player={player}
              isFavorite={favorites.includes(player.id)}
              onToggleFavorite={onToggleFavorite}
              onSelect={setSelectedPlayer}
            />
          </Col>
        ))}
      </Row>

      {visible.length === 0 && (
        <p className="empty-state">Aucun joueur dans cette catégorie.</p>
      )}

      <PlayerDetailModal player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />
    </>
  )
}
