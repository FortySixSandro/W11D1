import { configureStore } from '@reduxjs/toolkit'
import favouritesReducer from './reducers/favouritesReducer'

// ============================================================
// STORE
// Lo store è il "magazzino" unico dei dati condivisi dell'app.
// Qualsiasi componente può leggerci dentro (useSelector)
// o chiedere di cambiarlo (useDispatch).
//
// Lo stato finale avrà questa forma:
//   { favourites: { list: ['KMTX', 'Assignar', ...] } }
// ============================================================

const store = configureStore({
  reducer: {
    favourites: favouritesReducer,
  },
})

export default store
