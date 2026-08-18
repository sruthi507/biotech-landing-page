import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, type PanInfo } from 'framer-motion'
import { CAPABILITIES } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { CapabilityIcon } from '../visuals/CapabilityIcon'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const GAP = 24
const AUTOPLAY_MS = 5000

type Capability = (typeof CAPABILITIES)[number]

function CapabilityCard({ capability }: { capability: Capability }) {
  return (
    <article className="group glass-panel relative h-full overflow-hidden rounded-2xl p-7 transition-shadow duration-300 hover:shadow-[0_8px_40px_rgba(45,212,191,0.08)]">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/15 to-cyan-500/15 text-teal-400 transition-transform duration-300 group-hover:scale-110">
        <CapabilityIcon type={capability.icon} />
      </div>
      <h3 className="font-display text-lg font-semibold text-theme">{capability.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-theme-muted">{capability.description}</p>
      <div className="mt-5 flex items-center gap-1 text-xs font-medium text-teal-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        Learn more
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
          <path d="M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z" />
        </svg>
      </div>
    </article>
  )
}

function useVisibleCount() {
  const [visibleCount, setVisibleCount] = useState(1)

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setVisibleCount(3)
      else if (window.innerWidth >= 640) setVisibleCount(2)
      else setVisibleCount(1)
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return visibleCount
}

export function Capabilities() {
  const reducedMotion = useReducedMotion()
  const visibleCount = useVisibleCount()
  const containerRef = useRef<HTMLDivElement>(null)
  const [cardWidth, setCardWidth] = useState(0)
  const [index, setIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const maxIndex = Math.max(0, CAPABILITIES.length - visibleCount)
  const slideCount = maxIndex + 1

  const measure = useCallback(() => {
    if (!containerRef.current) return
    const containerWidth = containerRef.current.offsetWidth
    const width = (containerWidth - GAP * (visibleCount - 1)) / visibleCount
    setCardWidth(width)
  }, [visibleCount])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  useEffect(() => {
    setIndex((current) => Math.min(current, maxIndex))
  }, [maxIndex])

  const goTo = useCallback(
    (nextIndex: number) => {
      setIndex(Math.max(0, Math.min(nextIndex, maxIndex)))
    },
    [maxIndex],
  )

  const isFirst = index === 0
  const isLast = index === maxIndex

  const next = useCallback(() => {
    if (index < maxIndex) goTo(index + 1)
  }, [goTo, index, maxIndex])

  const prev = useCallback(() => {
    if (index > 0) goTo(index - 1)
  }, [goTo, index])

  useEffect(() => {
    if (reducedMotion || isPaused || slideCount <= 1 || isLast) return

    const timer = window.setInterval(next, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [isLast, isPaused, next, reducedMotion, slideCount])

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = cardWidth * 0.2
    if (info.offset.x < -threshold && !isLast) next()
    else if (info.offset.x > threshold && !isFirst) prev()
  }

  const slideOffset = index * (cardWidth + GAP)

  return (
    <section id="capabilities" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities / Services"
          title="Full-spectrum biotech capabilities"
          description="From foundational research to regulatory submission, our integrated service model accelerates every stage of therapeutic development."
          align="center"
        />

        <div
          className="relative mt-16"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div
            ref={containerRef}
            className="overflow-hidden"
            aria-roledescription="carousel"
            aria-label="Biotech capabilities"
          >
            <motion.div
              className="flex cursor-grab active:cursor-grabbing"
              style={{ gap: GAP }}
              drag={reducedMotion ? false : 'x'}
              dragConstraints={{
                left: -(maxIndex * (cardWidth + GAP)),
                right: 0,
              }}
              dragElastic={0.08}
              onDragEnd={handleDragEnd}
              animate={{ x: -slideOffset }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 260, damping: 32 }
              }
            >
              {CAPABILITIES.map((capability) => (
                <div
                  key={capability.title}
                  className="shrink-0"
                  style={{ width: cardWidth > 0 ? cardWidth : '100%' }}
                  aria-roledescription="slide"
                >
                  <CapabilityCard capability={capability} />
                </div>
              ))}
            </motion.div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            {!isFirst ? (
              <button
                type="button"
                onClick={prev}
                aria-label="Previous capability"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-theme bg-theme-hover text-theme-soft transition-colors hover:border-teal-500/30 hover:bg-teal-500/10 hover:text-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
              >
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            ) : (
              <div className="h-11 w-11 shrink-0" aria-hidden="true" />
            )}

            <div className="flex items-center gap-2" role="tablist" aria-label="Slide pagination">
              {Array.from({ length: slideCount }, (_, dotIndex) => (
                <button
                  key={dotIndex}
                  type="button"
                  role="tab"
                  aria-selected={dotIndex === index}
                  aria-label={`Go to slide ${dotIndex + 1}`}
                  onClick={() => goTo(dotIndex)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    dotIndex === index
                      ? 'w-8 bg-teal-400'
                      : 'w-2 bg-[var(--theme-dot)] hover:bg-[var(--theme-dot-hover)]'
                  }`}
                />
              ))}
            </div>

            {!isLast ? (
              <button
                type="button"
                onClick={next}
                aria-label="Next capability"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-theme bg-theme-hover text-theme-soft transition-colors hover:border-teal-500/30 hover:bg-teal-500/10 hover:text-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
              >
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 1 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            ) : (
              <div className="h-11 w-11 shrink-0" aria-hidden="true" />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
