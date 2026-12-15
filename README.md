# W11D1 – Remote Jobs con Redux

Motore di ricerca di offerte di lavoro da remoto (API `strive-benchmark.herokuapp.com/api/jobs`) a cui è stato aggiunto **Redux** per gestire le aziende preferite.

## Funzionalità
- Ricerca delle offerte per parola chiave
- Pagina con tutte le offerte di un'azienda (`/company/:company`)
- Stellina per aggiungere/rimuovere un'azienda dai preferiti (stato in Redux)
- Pagina separata con la lista dei preferiti (`/favourites`) e contatore nella navbar

## Miglioramenti (W11D2): reducer multipli e thunk
- **Action creator riscritti** come a lezione: `addToFavouritesAction`, `removeFromFavouritesAction`
- **Secondo reducer** (`jobsReducer`) che memorizza i risultati della ricerca: ultima query, offerte, caricamento ed errore
- **Store con `combineReducers`**: `{ favourites, jobs }`
- **Action creator asincrono** `getJobsAction(query)` (thunk): fa la fetch e spedisce `GET_JOBS_START` → `GET_JOBS_SUCCESS` / `GET_JOBS_ERROR`
- `MainSearch` non fa più la fetch: fa `dispatch(getJobsAction(query))` e legge i risultati con `useSelector`. Se apri un'azienda e torni indietro, la ricerca è ancora lì

## Struttura
```
src/
├── redux/
│   ├── store.js                    # combineReducers + configureStore
│   ├── actions/index.js            # tipi di azione, action creator e thunk
│   └── reducers/
│       ├── favouritesReducer.js    # aziende preferite
│       └── jobsReducer.js          # risultati della ricerca
├── components/  TopBar.jsx, Job.jsx
├── pages/       MainSearch.jsx, CompanySearchResults.jsx, Favourites.jsx
├── App.jsx      # rotte
└── main.jsx     # Provider + BrowserRouter
```

## Avvio
```
npm install
npm run dev
```
