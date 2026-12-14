import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Spinner, Alert } from 'react-bootstrap'
import Job from '../components/Job'

const baseEndpoint = 'https://strive-benchmark.herokuapp.com/api/jobs?company='

// Pagina con tutte le offerte di una singola azienda
const CompanySearchResults = () => {
  // useParams legge il pezzo variabile dell'URL: /company/KMTX -> { company: 'KMTX' }
  const { company } = useParams()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Ogni volta che cambia l'azienda nell'URL, rifaccio la fetch
  useEffect(() => {
    const getJobs = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(baseEndpoint + encodeURIComponent(company))
        if (!response.ok) throw new Error('Errore nel caricamento delle offerte')
        const { data } = await response.json()
        setJobs(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    getJobs()
  }, [company])

  return (
    <>
      <h1 className="mb-3">Offerte di {company}</h1>
      {loading && <Spinner animation="border" />}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && !error && jobs.length === 0 && (
        <p className="text-muted">Nessuna offerta trovata.</p>
      )}
      {jobs.map((jobData) => (
        <Job key={jobData._id} data={jobData} />
      ))}
    </>
  )
}

export default CompanySearchResults
