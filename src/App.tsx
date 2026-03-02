import './App.css'
import { useState } from 'react'

function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState('')

  const triggerRandomAnimation = () => {
    const animations = ['confetti', 'party-popper', 'glow-burst', 'water-bubbles'] as const
    const next = animations[Math.floor(Math.random() * animations.length)]

    const container = document.getElementById('animation-layer')
    if (!container) return

    container.innerHTML = ''
    container.dataset.animationType = next

    const animElement = document.createElement('div')
    animElement.className = `animation-base ${next}`
    container.appendChild(animElement)

    const duration = 1600
    window.setTimeout(() => {
      if (container.dataset.animationType === next) {
        container.innerHTML = ''
        delete container.dataset.animationType
      }
    }, duration)
  }

  const handleGreet = () => {
    if (!name.trim()) {
      setGreeting('')
      const container = document.getElementById('animation-layer')
      if (container) {
        container.innerHTML = ''
        delete container.dataset.animationType
      }
      return
    }

    setGreeting(`Hello ${name.trim()}`)
    triggerRandomAnimation()
  }

  return (
    <div className="app-root">
      <div className="background-gradient" />
      <div id="animation-layer" className="animation-layer" aria-hidden="true" />

      <main className="greeting-card">
        <header className="greeting-header">
          <h1 className="app-title">Modern Greeting</h1>
          <p className="app-subtitle">
            Type your name and enjoy a little celebration.
          </p>
        </header>

        <section className="greeting-form" aria-label="Greeting form">
          <label htmlFor="name-input" className="form-label">
            Enter Your Name
          </label>
          <input
            id="name-input"
            className="name-input"
            type="text"
            placeholder="Type your name here"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button
            type="button"
            className="greet-button"
            onClick={handleGreet}
            disabled={!name.trim()}
          >
            Greet
          </button>
        </section>

        <section className="greeting-output" aria-live="polite">
          {greeting && <p className="greeting-text">{greeting}</p>}
        </section>
      </main>
    </div>
  )
}

export default App
