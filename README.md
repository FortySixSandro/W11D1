# W11D1 – Remote Jobs con Redux

Motore di ricerca di offerte di lavoro da remoto (API `strive-benchmark.herokuapp.com/api/jobs`) a cui è stato aggiunto **Redux** per gestire le aziende preferite.

## Funzionalità
- Ricerca delle offerte per parola chiave
- Pagina con tutte le offerte di un'azienda (`/company/:company`)
- Stellina per aggiungere/rimuovere un'azienda dai preferiti (stato in Redux)
- Pagina separata con la lista dei preferiti (`/favourites`) e contatore nella navbar

## Struttura
```
src/
├── redux/
│   ├── store.js                    # lo store (configureStore)
│   ├── actions/index.js            # tipi di azione e action creator
│   └── reducers/favouritesReducer.js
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
