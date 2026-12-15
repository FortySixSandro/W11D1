import { Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { addToFavouritesAction, removeFromFavouritesAction } from '../redux/actions'

// Una singola riga della lista: stellina, azienda, titolo dell'offerta
const Job = ({ data }) => {
  // Leggo dallo store la lista delle aziende preferite...
  const favourites = useSelector((state) => state.favourites.list)
  // ...e mi prendo la funzione per "spedire" azioni allo store
  const dispatch = useDispatch()

  const isFavourite = favourites.includes(data.company_name)

  const toggleFavourite = () => {
    if (isFavourite) {
      dispatch(removeFromFavouritesAction(data.company_name))
    } else {
      dispatch(addToFavouritesAction(data.company_name))
    }
  }

  return (
    <Row className="mx-0 mt-3 p-3 border rounded align-items-center">
      <Col xs={3} className="d-flex align-items-center gap-2">
        <button
          type="button"
          className="star-btn"
          onClick={toggleFavourite}
          title={isFavourite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
        >
          {/* Stella piena se è tra i preferiti, vuota se no */}
          {isFavourite ? '★' : '☆'}
        </button>
        <Link to={`/company/${data.company_name}`}>{data.company_name}</Link>
      </Col>
      <Col xs={9}>
        <a href={data.url} target="_blank" rel="noreferrer">
          {data.title}
        </a>
      </Col>
    </Row>
  )
}

export default Job
