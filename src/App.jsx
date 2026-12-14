import { Routes, Route } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import TopBar from './components/TopBar'
import MainSearch from './pages/MainSearch'
import CompanySearchResults from './pages/CompanySearchResults'
import Favourites from './pages/Favourites'

function App() {
  return (
    <>
      <TopBar />
      <Container className="py-4">
        <Routes>
          <Route path="/" element={<MainSearch />} />
          {/* :company è un parametro: /company/KMTX -> company = "KMTX" */}
          <Route path="/company/:company" element={<CompanySearchResults />} />
          <Route path="/favourites" element={<Favourites />} />
        </Routes>
      </Container>
    </>
  )
}

export default App
