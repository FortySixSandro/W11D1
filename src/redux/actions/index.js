// ============================================================
// AZIONI
// Un'azione è solo un oggetto che descrive "cosa è successo".
// Ha sempre un "type" (il nome dell'evento) e, se serve,
// un "payload" (i dati che servono per gestirlo).
// ============================================================

// I nomi delle azioni stanno in costanti:
// se li scriviamo male, l'editor ce lo segnala subito.

// --- preferiti ---
export const ADD_TO_FAVOURITES = 'ADD_TO_FAVOURITES'
export const REMOVE_FROM_FAVOURITES = 'REMOVE_FROM_FAVOURITES'

// --- risultati della ricerca ---
export const GET_JOBS_START = 'GET_JOBS_START' // la fetch è partita
export const GET_JOBS_SUCCESS = 'GET_JOBS_SUCCESS' // sono arrivati i risultati
export const GET_JOBS_ERROR = 'GET_JOBS_ERROR' // qualcosa è andato storto

const baseEndpoint = 'https://strive-benchmark.herokuapp.com/api/jobs?search='

// ============================================================
// ACTION CREATOR "NORMALI" (sincroni)
// Funzioni che restituiscono l'oggetto azione già pronto:
// invece di scrivere { type, payload } a mano, scriviamo
// dispatch(addToFavouritesAction('KMTX')).
// ============================================================

export const addToFavouritesAction = (company) => ({
  type: ADD_TO_FAVOURITES,
  payload: company,
})

export const removeFromFavouritesAction = (company) => ({
  type: REMOVE_FROM_FAVOURITES,
  payload: company,
})

// ============================================================
// ACTION CREATOR ASINCRONO (thunk)
// Invece di un oggetto restituisce una FUNZIONE.
// configureStore include già il middleware "redux-thunk":
// quando gli passiamo una funzione, la esegue lui e ci dà dispatch.
// Così la fetch vive qui e il componente fa solo:
//   dispatch(getJobsAction('react'))
// ============================================================

export const getJobsAction = (query) => {
  return async (dispatch) => {
    // 1. avviso lo store che sto caricando (spinner acceso)
    dispatch({ type: GET_JOBS_START, payload: query })

    try {
      const response = await fetch(baseEndpoint + encodeURIComponent(query) + '&limit=20')
      if (!response.ok) throw new Error('Errore nella ricerca')
      const { data } = await response.json()

      // 2. salvo i risultati nello store
      dispatch({ type: GET_JOBS_SUCCESS, payload: data })
    } catch (err) {
      // 3. oppure salvo il messaggio d'errore
      dispatch({ type: GET_JOBS_ERROR, payload: err.message })
    }
  }
}
