import { useState } from 'react'
import { Row, Col } from 'react-bootstrap'
import MatchCard from './MatchCard.jsx'
import MatchDetailModal from './MatchDetailModal.jsx'

const filters = [
  { key: 'ALL', label: 'Tous' },
  { key: 'Terminé', label: 'Terminés' },
  { key: 'À venir', label: 'À venir' },
]

export default function MatchesList({ matches }) {
  const [activeFilter, setActiveFilter] = useState('ALL')
  const [selectedMatch, setSelectedMatch] = useState(null)

  const visible = activeFilter === 'ALL'
    ? matches
    : matches.filter(m => m.status === activeFilter)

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
        {visible.map(match => (
          <Col key={match.id} md={6}>
            <MatchCard match={match} onSelect={setSelectedMatch} />
          </Col>
        ))}
      </Row>

      {visible.length === 0 && (
        <p className="empty-state">Aucun match dans cette catégorie.</p>
      )}

      <MatchDetailModal match={selectedMatch} onClose={() => setSelectedMatch(null)} />
    </>
  )
}
