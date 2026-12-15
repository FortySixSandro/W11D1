import { configureStore, combineReducers } from '@reduxjs/toolkit'
import favouritesReducer from './reducers/favouritesReducer'
import jobsReducer from './reducers/jobsReducer'

// ============================================================
// STORE
// Lo store è il "magazzino" unico dei dati condivisi dell'app.
// Qualsiasi componente può leggerci dentro (useSelector)
// o chiedere di cambiarlo (useDispatch).
//
// Con più reducer li uniamo con combineReducers:
// ognuno gestisce solo il suo pezzo di stato.
// Lo stato finale avrà questa forma:
//   {
//     favourites: { list: ['KMTX', 'Assignar', ...] },
//     jobs: { query: 'react', content: [...], isLoading: false, error: '' }
//   }
// ============================================================

const rootReducer = combineReducers({
  favourites: favouritesReducer,
  jobs: jobsReducer,
})

// configureStore aggiunge da solo il middleware thunk,
// che serve per gli action creator asincroni (getJobsAction)
const store = configureStore({
  reducer: rootReducer,
})

export default store
