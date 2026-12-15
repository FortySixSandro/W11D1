import { ListGroup, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromFavouritesAction } from '../redux/actions'

// Pagina separata con la lista dei preferiti, letta direttamente dallo store
const Favourites = () => {
  const favourites = useSelector((state) => state.favourites.list)
  const dispatch = useDispatch()

  return (
    <>
      <h1>Aziende preferite</h1>

      {favourites.length === 0 ? (
        <p className="text-muted">Nessuna azienda tra i preferiti.</p>
      ) : (
        <ListGroup className="mt-3">
          {favourites.map((company) => (
            <ListGroup.Item
              key={company}
              className="d-flex justify-content-between align-items-center"
            >
              <Link to={`/company/${company}`}>{company}</Link>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => dispatch(removeFromFavouritesAction(company))}
              >
                Rimuovi
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </>
  )
}

export default Favourites
