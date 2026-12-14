import { useState } from 'react'
import { Form, Spinner, Alert } from 'react-bootstrap'
import Job from '../components/Job'

const baseEndpoint = 'https://strive-benchmark.herokuapp.com/api/jobs?search='

// Pagina principale: barra di ricerca + risultati.
// I risultati sono "locali" (servono solo qui), quindi restano in useState:
// in Redux mettiamo solo quello che serve a più pagine (i preferiti).
const MainSearch = () => {
  const [query, setQuery] = useState('')
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!query.trim()) return

    setLoading(true)
    setError('')
    try {
      const response = await fetch(baseEndpoint + encodeURIComponent(query) + '&limit=20')
      if (!response.ok) throw new Error('Errore nella ricerca')
      const { data } = await response.json()
      setJobs(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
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

      {loading && <Spinner animation="border" className="mt-4" />}
      {error && <Alert variant="danger" className="mt-3">{error}</Alert>}

      {jobs.map((jobData) => (
        <Job key={jobData._id} data={jobData} />
      ))}
    </>
  )
}

export default MainSearch
