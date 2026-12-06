import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header.jsx'

function App() {
  const [query, setQuery] = useState('')

  return (
    <>
      <div className="App">
        <Header/>
        <h2 id="buscador">Buscador de usuarios</h2>
        <input type ="text" id="query" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Introduce el nombre del usuario" />
        <button id="buttonsearch">Buscar</button>
      </div>
      
    </>
  )
}

export default App
