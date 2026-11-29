import { Card } from 'react-bootstrap'

export default function MatchCard({ match, onSelect }) {
  const { competition, team1, team2, score1, score2, date, time, status } = match
  const isPlayed = status === 'Terminé'
  return (
    <Card className="match-card">
      <Card.Body>
        <div className="match-top-row">
          <span className="match-competition">{competition}</span>
          <span className={`status-pill ${isPlayed ? 'played' : 'upcoming'}`}>{status}</span>
        </div>

        <div className="match-teams">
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

        <div className="match-bottom-row">
          <span>{date}</span>
          <span>·</span>
          <span>{time}</span>
        </div>

        <button type="button" className="profile-btn" onClick={() => onSelect(match)}>
          Détails du match
        </button>
      </Card.Body>
    </Card>
  )
}
