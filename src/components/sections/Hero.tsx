import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '../ui/Button'
import { DnaHelix } from '../visuals/DnaHelix'
import { ParticleField } from '../visuals/ParticleField'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !contentRef.current) return

    const ctx = gsap.context(() => {
      gsap.from(contentRef.current!.children, {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2,
      })

      gsap.to(sectionRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        opacity: 0.3,
        y: -80,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />
      <ParticleField />

      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-32">
        <div ref={contentRef}>
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/5 px-4 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-xs font-medium uppercase tracking-wider text-teal-400">
              Series C · Cambridge, MA
            </span>
          </motion.div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Engineering life at the{' '}
            <span className="text-gradient">molecular level</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            HelixNova Biosciences develops precision therapeutics through AI-driven
            discovery and advanced genomic engineering — transforming how we treat
            genetic disease.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#technology">
              Explore Our Science
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </Button>
            <Button href="#contact" variant="secondary">
              Request Partnership
            </Button>
          </div>

          <div className="mt-14 flex items-center gap-8 border-t border-white/5 pt-8">
            <div>
              <p className="font-display text-2xl font-bold text-white">47</p>
              <p className="text-xs text-slate-500">Programs in pipeline</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div>
              <p className="font-display text-2xl font-bold text-white">$380M</p>
              <p className="text-xs text-slate-500">Total funding raised</p>
            </div>
            <div className="hidden h-8 w-px bg-white/10 sm:block" />
            <div className="hidden sm:block">
              <p className="font-display text-2xl font-bold text-white">3</p>
              <p className="text-xs text-slate-500">FDA breakthrough designations</p>
            </div>
          </div>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative"
        >
          <div className="glass-panel glow-teal relative rounded-3xl p-8 lg:p-12">
            <DnaHelix />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl bg-nova-900/80 px-4 py-3 backdrop-blur-sm">
              <div>
                <p className="text-xs text-slate-500">Live sequence analysis</p>
                <p className="font-mono text-sm text-teal-400">ATCG-2847 · 99.7% match</p>
              </div>
              <span className="flex h-2 w-2 rounded-full bg-emerald-400">
                <span className="absolute h-2 w-2 animate-ping rounded-full bg-emerald-400 opacity-75" />
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-slate-500"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
