import { Navbar, Nav, Container } from 'react-bootstrap'

export default function AppNavbar({ favoritesCount }) {
  return (
    <Navbar expand="md" sticky="top" className="fifa-navbar" variant="dark">
      <Container>
        <Navbar.Brand href="#">
          <span className="brand-badge">⚽</span>
          FIFA App
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="fifa-nav" />
        <Navbar.Collapse id="fifa-nav" className="justify-content-end">
          <Nav className="align-items-center">
            <Nav.Link href="#players">Players</Nav.Link>
            <Nav.Link href="#matches">Matches</Nav.Link>
            <Nav.Link href="#teams">Teams</Nav.Link>
            <Nav.Link href="#players" className="nav-fav-link">
              ★ Favoris {favoritesCount > 0 && <span className="nav-fav-count">{favoritesCount}</span>}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
