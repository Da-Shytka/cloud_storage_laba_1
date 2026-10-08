import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiMessage, setApiMessage] = useState('Loading message from API...')

  useEffect(() => {
    fetch('http://localhost:3000/api/message')
      .then((response) => response.json())
      .then((data) => {
        setApiMessage(data.message)
      })
      .catch(() => {
        setApiMessage('Backend API is not available')
      })
  }, [])

  return (
    <main className="app">
      <section className="panel">
        <p className="label">Docker laboratory work</p>
        <h1>React frontend</h1>
        <p className="description">
          This page receives data from a simple backend API.
        </p>

        <div className="api-card">
          <span>API response</span>
          <strong>{apiMessage}</strong>
        </div>
      </section>
    </main>
  )
}

export default App