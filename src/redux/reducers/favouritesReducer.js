import { ADD_TO_FAVOURITES, REMOVE_FROM_FAVOURITES } from '../actions'

// ============================================================
// REDUCER
// Il reducer è una funzione che riceve:
//   - lo stato attuale
//   - l'azione appena arrivata
// e restituisce lo stato NUOVO.
//
// Regola d'oro: non si modifica mai lo stato vecchio
// (niente push, niente splice): se ne crea sempre una copia.
// ============================================================

// Lo stato di partenza: nessuna azienda tra i preferiti
const initialState = {
  list: [],
}

const favouritesReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_FAVOURITES:
      // Se l'azienda c'è già, non la aggiungiamo due volte
      if (state.list.includes(action.payload)) return state
      return {
        ...state, // copio tutto quello che c'era
        list: [...state.list, action.payload], // nuovo array con l'azienda in più
      }

    case REMOVE_FROM_FAVOURITES:
      return {
        ...state,
        // filter crea un nuovo array senza l'azienda da togliere
        list: state.list.filter((company) => company !== action.payload),
      }

    // Azione che non ci riguarda: lo stato resta com'è
    default:
      return state
  }
}

export default favouritesReducer
