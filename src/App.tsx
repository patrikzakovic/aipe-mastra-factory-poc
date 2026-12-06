import { useCallback, useEffect, useState } from 'react'
import { CapabilityCard } from './components/CapabilityCard'
import { CapabilityModal } from './components/CapabilityModal'
import { engineeringCapabilities } from './data'
import type { EngineeringCapability } from './types'
import './styles.css'

type Theme = 'light' | 'dark'

const themeStorageKey = 'engineering-showcase-theme'

function getInitialTheme(): Theme {
  const storedTheme = localStorage.getItem(themeStorageKey)
  return storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : 'light'
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [selectedCapability, setSelectedCapability] = useState<EngineeringCapability | null>(null)
  const closeModal = useCallback(() => setSelectedCapability(null), [])

  useEffect(() => {
    localStorage.setItem(themeStorageKey, theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <header className="hero">
        <div className="hero__topline">
          <div className="hero__eyebrow">AI-Powered Engineering Initiative</div>
          <button
            className="theme-toggle"
            type="button"
            aria-pressed={theme === 'dark'}
            onClick={toggleTheme}
          >
            Dark mode
          </button>
        </div>
        <h1>Engineering Showcase</h1>
        <p>
          Explore the capabilities that help teams move from ideas to reliable software with speed,
          quality, and human oversight.
        </p>
      </header>

      <main>
        <div className="section-heading">
          <div>
            <p className="section-heading__label">Our capabilities</p>
            <h2>Modern engineering, made practical</h2>
          </div>
          <p>{engineeringCapabilities.length} focus areas</p>
        </div>

        <section className="capability-grid" aria-label="Engineering capabilities">
          {engineeringCapabilities.map((capability) => (
            <CapabilityCard
              key={capability.id}
              capability={capability}
              onViewDetails={setSelectedCapability}
            />
          ))}
        </section>
      </main>

      <footer>
        <span>Engineering Showcase</span>
        <span>AI executes. Humans stay in control.</span>
      </footer>

      {selectedCapability && (
        <CapabilityModal capability={selectedCapability} onClose={closeModal} />
      )}
    </div>
  )
}
