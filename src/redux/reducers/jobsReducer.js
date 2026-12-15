import { GET_JOBS_START, GET_JOBS_SUCCESS, GET_JOBS_ERROR } from '../actions'

// ============================================================
// REDUCER DEI RISULTATI DI RICERCA
// Secondo "cassetto" dello store: tiene l'ultima ricerca fatta.
// Siccome sta in Redux e non in useState, i risultati
// sopravvivono quando si cambia pagina e poi si torna indietro.
// ============================================================

const initialState = {
  query: '', // l'ultima parola cercata
  content: [], // le offerte trovate
  isLoading: false,
  error: '', // messaggio d'errore ('' = nessun errore)
}

const jobsReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_JOBS_START:
      return {
        ...state,
        query: action.payload,
        isLoading: true,
        error: '',
      }

    case GET_JOBS_SUCCESS:
      return {
        ...state,
        content: action.payload,
        isLoading: false,
      }

    case GET_JOBS_ERROR:
      return {
        ...state,
        content: [],
        isLoading: false,
        error: action.payload,
      }

    default:
      return state
  }
}

export default jobsReducer
