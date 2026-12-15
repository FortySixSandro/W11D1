import { useState } from 'react'
import { Form, Spinner, Alert } from 'react-bootstrap'
import { useSelector, useDispatch } from 'react-redux'
import { getJobsAction } from '../redux/actions'
import Job from '../components/Job'

// Pagina principale: barra di ricerca + risultati.
// I risultati ora stanno in Redux (state.jobs): la fetch la fa
// l'action creator asincrono getJobsAction, qui ci limitiamo a leggere.
const MainSearch = () => {
  const { query: lastQuery, content: jobs, isLoading, error } = useSelector((state) => state.jobs)
  const dispatch = useDispatch()

  // Il testo dell'input resta locale (serve solo qui),
  // ma parte dall'ultima ricerca fatta, così tornando indietro la ritroviamo
  const [query, setQuery] = useState(lastQuery)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    dispatch(getJobsAction(query.trim()))
  }

  return (
    <>
      <h1 className="mb-3">Cerca un lavoro da remoto</h1>
      <Form onSubmit={handleSubmit}>
        <Form.Control
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Scrivi e premi Invio (es. react)"
        />
      </Form>

      {isLoading && <Spinner animation="border" className="mt-4" />}
      {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
      {!isLoading && !error && lastQuery && jobs.length === 0 && (
        <p className="text-muted mt-3">Nessuna offerta trovata per "{lastQuery}".</p>
      )}

      {!isLoading && jobs.map((jobData) => <Job key={jobData._id} data={jobData} />)}
    </>
  )
}

export default MainSearch
