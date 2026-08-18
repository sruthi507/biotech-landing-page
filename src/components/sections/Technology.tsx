import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TECHNOLOGY_ITEMS } from '../../data/content'
import { FOCUS_RING } from '../../constants/a11y'
import SectionHeading from '../ui/SectionHeading'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { getScrollBehavior } from '../../utils/getScrollBehavior'

gsap.registerPlugin(ScrollTrigger)

const Technology = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      TECHNOLOGY_ITEMS.forEach((_, index) => {
        ScrollTrigger.create({
          trigger: `#tech-panel-${index}`,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section ref={sectionRef} id="technology" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-teal-500/[0.02] to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technology / Research"
          title="Platforms built for breakthrough science"
          description="Three integrated technology platforms power our end-to-end discovery engine — from raw genomic data to clinical-grade therapeutics."
          align="center"
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          <div className="hidden lg:col-span-4 lg:block">
            <nav aria-label="Technology platforms" className="sticky top-32 space-y-2">
              {TECHNOLOGY_ITEMS.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-current={activeIndex === index ? 'true' : undefined}
                  onClick={() => {
                    document.getElementById(`tech-panel-${index}`)?.scrollIntoView({
                      behavior: getScrollBehavior(),
                      block: 'center',
                    })
                  }}
                  className={`${FOCUS_RING} w-full rounded-xl px-5 py-4 text-left transition-all duration-300 ${
                    activeIndex === index
                      ? 'glass-panel border-teal-500/30 bg-teal-500/5'
                      : 'border border-transparent hover:bg-theme-hover'
                  }`}
                >
                  <p className="text-xs uppercase tracking-wider text-teal-400">{item.subtitle}</p>
                  <p className="mt-1 font-display text-lg font-semibold text-theme">{item.title}</p>
                </button>
              ))}
            </nav>
          </div>

          <div className="space-y-8 lg:col-span-8">
            {TECHNOLOGY_ITEMS.map((item, index) => (
              <motion.article
                key={item.title}
                id={`tech-panel-${index}`}
                initial={reducedMotion ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6 }}
                className="glass-panel group relative overflow-hidden rounded-2xl p-8 lg:p-10"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-teal-500/10 to-cyan-500/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />

                <div className="relative">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-500/10 font-mono text-sm font-bold text-teal-400">
                      0{index + 1}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-theme-subtle">
                      {item.subtitle}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-theme sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-theme-muted">
                    {item.description}
                  </p>

                  <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-theme-surface">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-400"
                      initial={{ width: '0%' }}
                      whileInView={{ width: `${65 + index * 10}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Technology
