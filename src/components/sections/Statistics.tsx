import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { STATS } from '../../data/content'
import AnimatedCounter from '../ui/AnimatedCounter'
import SectionHeading from '../ui/SectionHeading'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const Statistics = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !gridRef.current) return

    const ctx = gsap.context(() => {
      gsap.from(gridRef.current!.children, {
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 75%',
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'back.out(1.4)',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section ref={sectionRef} id="impact" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-r from-teal-500/[0.03] via-transparent to-cyan-500/[0.03]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Statistics / Impact"
          title="Measurable impact at scale"
          description="Our platforms and partnerships deliver quantifiable results across the full therapeutic development lifecycle."
          align="center"
        />

        <div
          ref={gridRef}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              role="group"
              aria-label={stat.label}
              className="glass-panel group relative overflow-hidden rounded-2xl p-8 text-center transition-colors hover:border-teal-500/20"
            >
              <p className="font-mono text-4xl font-bold text-gradient sm:text-5xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </p>
              <p className="mt-3 text-sm text-theme-muted">{stat.label}</p>
              <div className="absolute -bottom-4 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-teal-500/5 blur-xl transition-all group-hover:bg-teal-500/10" />
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {[
            {
              quote:
                'HelixNova\'s NovaSeq platform reduced our genomic profiling timeline from 6 weeks to 4 days.',
              author: 'Dr. Sarah Chen',
              role: 'VP Research, Meridian Oncology',
            },
            {
              quote:
                'The HelixFold AI predictions were validated in 89% of our structural biology experiments.',
              author: 'Prof. James Okonkwo',
              role: 'Director, Cambridge Structural Lab',
            },
            {
              quote:
                'Their regulatory science team guided us through FDA breakthrough designation in record time.',
              author: 'Lisa Park',
              role: 'CEO, GenePath Therapeutics',
            },
          ].map((testimonial) => (
            <blockquote
              key={testimonial.author}
              className="glass-panel rounded-2xl p-6"
            >
              <p className="text-sm italic leading-relaxed text-theme-soft">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <footer className="mt-4 border-t border-theme-subtle pt-4">
                <p className="text-sm font-medium text-theme">{testimonial.author}</p>
                <p className="text-xs text-theme-subtle">{testimonial.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Statistics
