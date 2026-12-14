// ============================================================
// AZIONI
// Un'azione è solo un oggetto che descrive "cosa è successo".
// Ha sempre un "type" (il nome dell'evento) e, se serve,
// un "payload" (i dati che servono per gestirlo).
// ============================================================

// I nomi delle azioni li salviamo in costanti:
// così se sbagliamo a scriverli, l'editor ce lo segnala subito.
export const ADD_TO_FAVOURITES = 'ADD_TO_FAVOURITES'
export const REMOVE_FROM_FAVOURITES = 'REMOVE_FROM_FAVOURITES'

// Gli "action creator" sono funzioni che restituiscono l'azione già pronta.
// Invece di scrivere ogni volta { type: ..., payload: ... } a mano,
// scriviamo addToFavourites('KMTX').
export const addToFavourites = (company) => ({
  type: ADD_TO_FAVOURITES,
  payload: company,
})

export const removeFromFavourites = (company) => ({
  type: REMOVE_FROM_FAVOURITES,
  payload: company,
})
