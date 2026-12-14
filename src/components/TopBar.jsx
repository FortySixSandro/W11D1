import { Navbar, Container, Nav } from 'react-bootstrap'
import { NavLink, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const TopBar = () => {
  // useSelector "pesca" un pezzo dello stato dallo store.
  // Qui ci serve solo quante aziende ci sono tra i preferiti.
  // Quando la lista cambia, la TopBar si aggiorna da sola.
  const favouritesCount = useSelector((state) => state.favourites.list.length)

  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">
          Remote Jobs
        </Navbar.Brand>
        <Nav className="ms-auto">
          {/* NavLink aggiunge da solo la classe "active" alla pagina in cui siamo */}
          <Nav.Link as={NavLink} to="/" end>
            Cerca
          </Nav.Link>
          <Nav.Link as={NavLink} to="/favourites">
            Preferiti ({favouritesCount})
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default TopBar
