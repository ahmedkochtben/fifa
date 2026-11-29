import { Modal } from 'react-bootstrap'

export default function MatchDetailModal({ match, onClose }) {
  if (!match) return null
  const { competition, team1, team2, score1, score2, date, time, status, venue, referee } = match
  const isPlayed = status === 'Terminé'

  return (
    <Modal show={!!match} onHide={onClose} centered contentClassName="fifa-modal">
      <Modal.Body>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Fermer">✕</button>

        <span className="match-competition">{competition}</span>
        <div className="match-teams detail-match-teams">
          <div className="match-team">
            <div className="match-logo">{team1[0]}</div>
            <span>{team1}</span>
          </div>
          <div className="match-score">
            {isPlayed ? `${score1} - ${score2}` : <span className="vs">VS</span>}
          </div>
          <div className="match-team">
            <div className="match-logo">{team2[0]}</div>
            <span>{team2}</span>
          </div>
        </div>

        <div className="detail-chip-row">
          <div className="detail-chip"><span>{date}</span><small>Date</small></div>
          <div className="detail-chip"><span>{time}</span><small>Heure</small></div>
          <div className="detail-chip"><span>{venue}</span><small>Stade</small></div>
          <div className="detail-chip"><span>{referee}</span><small>Arbitre</small></div>
        </div>
      </Modal.Body>
    </Modal>
  )
}
