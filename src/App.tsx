import { useCallback, useState } from 'react'
import { CapabilityCard } from './components/CapabilityCard'
import { CapabilityModal } from './components/CapabilityModal'
import { engineeringCapabilities } from './data'
import type { EngineeringCapability } from './types'
import './styles.css'

export default function App() {
  const [selectedCapability, setSelectedCapability] = useState<EngineeringCapability | null>(null)
  const closeModal = useCallback(() => setSelectedCapability(null), [])

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero__eyebrow">AI-Powered Engineering Initiative</div>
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
