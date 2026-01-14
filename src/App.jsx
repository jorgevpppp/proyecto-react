import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1 style={{ color: '#fb6161ff' }}>¡Mi Primer App con React!</h1>
      <div className="card">
        <button 
          onClick={() => setCount((count) => count + 1)}
          style={{ backgroundColor: '#d5ff18ff', color: '#fff', padding: '10px 20px', borderRadius: '5px', border: 'none', cursor: 'pointer' }}
        >
          Contador: {count}
        </button>
        <p style={{ color: '#888' }}>
          Edita <code>src/App.jsx</code> para ver los cambios en tiempo real
        </p>
      </div>
      <p className="read-the-docs" style={{ color: '#888' }}>
        Haz clic en los logos para aprender más
      </p>
    </>
  )
}

export default App
