import { CAPABILITIES } from '../../data/content'
import CapabilityIcon from '../visuals/CapabilityIcon'

type Capability = (typeof CAPABILITIES)[number]

type CapabilityCardProps = {
  capability: Capability
}

const CapabilityCard = ({ capability }: CapabilityCardProps) => {
  return (
    <article className="group glass-panel relative h-full overflow-hidden rounded-2xl p-7 transition-shadow duration-300 hover:shadow-[0_8px_40px_rgba(45,212,191,0.08)]">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/15 to-cyan-500/15 text-teal-400 transition-transform duration-300 group-hover:scale-110">
        <CapabilityIcon type={capability.icon} />
      </div>
      <h3 className="font-display text-lg font-semibold text-theme">{capability.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-theme-muted">{capability.description}</p>
      <div className="mt-5 flex items-center gap-1 text-xs font-medium text-teal-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-safe:group-hover:opacity-100" aria-hidden="true">
        Learn more
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
          <path d="M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z" />
        </svg>
      </div>
    </article>
  )
}

export default CapabilityCard
