import { useEffect, useRef } from 'react'
import type { EngineeringCapability } from '../types'

interface CapabilityModalProps {
  capability: EngineeringCapability
  onClose: () => void
}

export function CapabilityModal({ capability, onClose }: CapabilityModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.classList.add('modal-open')

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('modal-open')
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          className="modal__close"
          type="button"
          aria-label="Close details"
          onClick={onClose}
        >
          ×
        </button>
        <div className="modal__icon" aria-hidden="true">
          {capability.icon}
        </div>
        <p className="modal__category">{capability.category}</p>
        <h2 id="modal-title">{capability.title}</h2>
        <p>{capability.detailedDescription}</p>
        <div className="modal__additional">
          <h3>Additional information</h3>
          <p>{capability.additionalInformation}</p>
        </div>
        <button className="modal__action" type="button" onClick={onClose}>
          Close
        </button>
      </section>
    </div>
  )
}
