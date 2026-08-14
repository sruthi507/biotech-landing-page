import { motion } from 'framer-motion'
import { CAPABILITIES } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { CapabilityIcon } from '../visuals/CapabilityIcon'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function Capabilities() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="capabilities" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities / Services"
          title="Full-spectrum biotech capabilities"
          description="From foundational research to regulatory submission, our integrated service model accelerates every stage of therapeutic development."
          align="center"
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((capability, index) => (
            <motion.article
              key={capability.title}
              initial={reducedMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              className="group glass-panel relative overflow-hidden rounded-2xl p-7 transition-shadow duration-300 hover:shadow-[0_8px_40px_rgba(45,212,191,0.08)]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/15 to-cyan-500/15 text-teal-400 transition-transform duration-300 group-hover:scale-110">
                <CapabilityIcon type={capability.icon} />
              </div>
              <h3 className="font-display text-lg font-semibold text-white">{capability.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{capability.description}</p>
              <div className="mt-5 flex items-center gap-1 text-xs font-medium text-teal-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Learn more
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
                  <path d="M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z" />
                </svg>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
