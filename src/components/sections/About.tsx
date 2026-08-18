import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeading from '../ui/SectionHeading'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const MILESTONES = [
  { year: '2018', event: 'Founded in Cambridge with a vision for precision genomics' },
  { year: '2020', event: 'Launched NovaSeq platform, processing 1M sequences daily' },
  { year: '2022', event: 'First IND approval for CRISPR-based therapeutic candidate' },
  { year: '2024', event: 'Expanded to 340 researchers across 3 global labs' },
] as const

const About = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !cardsRef.current) return

    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current!.children, {
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section ref={sectionRef} id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          <SectionHeading
            eyebrow="About / Innovation"
            title="Redefining what's possible in therapeutic discovery"
            description="We combine deep biological expertise with computational power to solve the most complex challenges in human health — from rare genetic disorders to oncology."
          />

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="glass-panel rounded-2xl p-8"
          >
            <p className="text-sm leading-relaxed text-theme-muted">
              At HelixNova, we believe the next generation of medicine will be built on
              a foundation of molecular precision. Our interdisciplinary teams of
              computational biologists, structural chemists, and clinical researchers
              work in integrated cycles — shortening the path from hypothesis to
              therapeutic candidate.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-theme-muted">
              With proprietary datasets spanning 12 billion genomic data points and
              AI models trained on structural biology at scale, we identify targets
              others miss and engineer solutions with unprecedented specificity.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Genomics', 'Proteomics', 'Cell Therapy', 'AI/ML', 'Structural Biology'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-teal-500/20 bg-teal-500/5 px-3 py-1 text-xs text-teal-400"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </motion.div>
        </div>

        <div ref={cardsRef} className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((item) => (
            <article
              key={item.year}
              className="group theme-transition relative overflow-hidden rounded-2xl border border-theme-subtle bg-theme-card p-6 transition-colors hover:border-teal-500/20 hover:bg-theme-hover"
            >
              <span className="font-mono text-3xl font-bold text-teal-500/30 transition-colors group-hover:text-teal-500/50">
                {item.year}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-theme-muted">{item.event}</p>
              <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-teal-500/5 transition-transform group-hover:scale-150" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
