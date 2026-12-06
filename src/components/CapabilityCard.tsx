import type { EngineeringCapability } from '../types'

interface CapabilityCardProps {
  capability: EngineeringCapability
  onViewDetails: (capability: EngineeringCapability) => void
}

export function CapabilityCard({ capability, onViewDetails }: CapabilityCardProps) {
  return (
    <article className="capability-card">
      <div className="capability-card__icon" aria-hidden="true">
        {capability.icon}
      </div>
      <p className="capability-card__category">{capability.category}</p>
      <h2>{capability.title}</h2>
      <p className="capability-card__description">{capability.shortDescription}</p>
      <button type="button" onClick={() => onViewDetails(capability)}>
        View Details
      </button>
    </article>
  )
}
