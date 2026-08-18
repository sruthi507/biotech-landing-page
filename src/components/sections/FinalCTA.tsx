import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import Button from '../ui/Button'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const FinalCTA = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !glowRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(glowRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: true,
        },
        scale: 1.3,
        opacity: 0.6,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section ref={sectionRef} id="contact" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-teal-500/20 cta-panel px-8 py-16 text-center sm:px-16 lg:py-24">
          <div
            ref={glowRef}
            className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/20 blur-[100px]"
            aria-hidden="true"
          />

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">
              Start the conversation
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold text-theme sm:text-4xl lg:text-5xl">
              Ready to advance the next breakthrough?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-theme-muted sm:text-lg">
              Partner with HelixNova to accelerate your therapeutic programs. Our team
              of scientists and strategists is ready to explore collaboration
              opportunities.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button href="mailto:partnerships@helixnova.bio">
                Schedule a Discovery Call
              </Button>
              <Button href="#technology" variant="secondary">
                View Our Research
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-theme-subtle">
              <a
                href="mailto:partnerships@helixnova.bio"
                className="rounded-sm transition-colors hover:text-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
              >
                partnerships@helixnova.bio
              </a>
              <span className="hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <a
                href="tel:+16175550142"
                className="rounded-sm transition-colors hover:text-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
              >
                +1 (617) 555-0142
              </a>
              <span className="hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span>Cambridge, MA</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default FinalCTA
