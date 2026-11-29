import { useState, useEffect } from 'react'
import './App.css'
import AppNavbar from './components/AppNavbar.jsx'
import AppFooter from './components/AppFooter.jsx'
import PlayersList from './components/PlayersList.jsx'
import MatchesList from './components/MatchesList.jsx'
import players from './data/players.js'
import matches from './data/matches.js'

export default function App() {
  const [favorites, setFavorites] = useState([])
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  const avgRating = Math.round(
    players.reduce((sum, p) => sum + p.rating, 0) / players.length
  )
  const upcoming = matches.filter(m => m.status === 'À venir').length

  return (
    <div>
      <AppNavbar favoritesCount={favorites.length} />

      <div className="fifa-hero">
        <span className="eyebrow">Club Overview</span>
        <h1>FC <span className="accent">Barcelona</span></h1>
        <p>Découvrez l'effectif et les derniers matchs de l'équipe</p>

        <div className="hero-stats">
          <div className="stat-chip">
            <span className="stat-value">{players.length}</span>
            <span className="stat-label">Joueurs</span>
          </div>
          <div className="stat-chip">
            <span className="stat-value">{avgRating}</span>
            <span className="stat-label">Note moyenne</span>
          </div>
          <div className="stat-chip">
            <span className="stat-value">{matches.length}</span>
            <span className="stat-label">Matchs</span>
          </div>
          <div className="stat-chip">
            <span className="stat-value">{upcoming}</span>
            <span className="stat-label">À venir</span>
          </div>
          <div className="stat-chip">
            <span className="stat-value">{favorites.length}</span>
            <span className="stat-label">Favoris</span>
          </div>
        </div>
      </div>

      <section id="players" className="fifa-section">
        <div className="section-head">
          <span className="eyebrow">Effectif</span>
          <h2>Players</h2>
        </div>
        <PlayersList players={players} favorites={favorites} onToggleFavorite={toggleFavorite} />
      </section>

      <section id="matches" className="fifa-section">
        <div className="section-head">
          <span className="eyebrow">Calendrier</span>
          <h2>Matches</h2>
        </div>
        <MatchesList matches={matches} />
      </section>

      <AppFooter />

      <button
        type="button"
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Retour en haut"
      >
        ↑
      </button>
    </div>
  )
}
