# Web App – Frontend



- **React** con  **Vite**
- **React Router DOM** per la gestione delle pagine/route
- **Axios** per le chiamate HTTP verso il backend
- **Bootstrap**  per lo stile di base e il layout responsive

## Milestone 0 – Progettazione

**Obiettivo:** ragionare su come impostare la struttura del frontend in modo da sfruttare al meglio la riusabilità dei componenti React e delle loro props.

Attività svolte:

- Definizione dei **macro-componenti** dell’interfaccia esempi: Header, Footer Layout, HomePage, ListaElementi, DettaglioElemento, ecc.
- Individuazione dei **dati** che ogni componente dovrà ricevere tramite **props**.
- Prima idea di **routing** 

## Milestone 1 – Setup del progetto React

**Obiettivo:** creare il progetto React con Vite, ripulire il template e installare le librerie necessarie.

### 1. Creazione progetto con Vite
npm create vite@latest
cd nome-progetto-
npm install

### Installazione librerie

Nel terminale, dentro la cartella del progetto:

npm install react-router-dom axios bootstrap
react-router-dom =  gestione delle pagine/route
axios = chiamate HTTP verso il backend
bootstrap = stile di base e layout responsive

- importare **Bootstrap** in main.jsx
  import 'bootstrap/dist/css/bootstrap.min.css'

  src/
 ├─ components/
 │    ├─ Header.jsx
 │    ├─ Footer.jsx
 │    └─ Layout.jsx
 ├─ pages/
 │    ├─ HomePage.jsx
 │    └─ MovieDetailPage.jsx
 ├─ App.jsx
 └─ main.jsx

Configurazione del Router dentro App.jsx

## 🟦 MILESTONE 2 — Layout + Routing
✔ Creazione del componente Layout.jsx

Contiene:

<Header >

<Outlet /> (spazio dove vengono caricate le pagine)

<Footer >

✔ Spiegazione di <Outlet>

È lo "spazio vuoto" dove React Router inserisce la pagina attiva.

Usato per non ripetere header e footer in ogni pagina.

✔ Header con Navbar e NavLink

Navbar con link:

Home

Movies (o altro)

Spiegazione di NavLink e classe attiva

✔ Footer posizionato correttamente

Spiegazione sul perché resta alto finché non c’è contenuto

Confermo che scende automaticamente con le card

## 🟦 MILESTONE 3 — Collegamento Backend ↔ Frontend
✔ Installazione e attivazione CORS nel backend

Installato solo nel backend

Aggiunto:

app.use(cors());


Per permettere richieste da React (5173) verso Express (3000)

✔ Esposizione cartella public/

Conferma del middleware corretto:

app.use(express.static("public"));


Backend ora espone immagini come:

http://localhost:3000/inception.jpg

✔ Test di funzionamento delle immagini

Verifica nel browser

Fix dell’ordine dei middleware in server.js

## 🟦 MILESTONE 3 — HomePage dinamica
✔ Creazione dello stato dei film

useState([]) per salvare la lista

✔ Fetch dei film dal backend con Axios

useEffect() con GET verso http://localhost:3000/movies

✔ Card dinamiche con .map()

Ogni card mostra:

titolo

abstract

genere

immagine generata automaticamente

✔ Funzione per creare automaticamente il nome dell’immagine

Trasforma il titolo in nome file

Inception → inception.jpg

The Matrix → the_matrix.jpg (correzione in jpg)

Fix immagine Matrix tramite rinomina file

✔ Inserimento del bottone “Vedi dettagli”

Uso di <Link> dentro le card

## 🟦 Risultato attuale del progetto

La HomePage mostra tutti i film reali provenienti dal backend
Ogni card ha immagine, titolo, abstract e genere
Tutte le immagini vengono caricate correttamente da /public
Header e footer funzionano anche se fanno un po' pena 
Navbar funzionante
Link verso /movies/:id già attivo

