import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.jsx"  //app è il contenitore di tutto quello chevedrò nel browser
import "bootstrap/dist/css/bootstrap.min.css";

//monto l'App
ReactDOM.createRoot(document.getElementById('root')).render(  //cerca nel file html elemento id (render= fai a vedere a schermo)

  <App />

);
