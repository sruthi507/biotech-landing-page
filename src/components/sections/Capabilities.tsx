import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react'
import { motion, type PanInfo } from 'framer-motion'
import { announce } from '../../utils/announce'
import { CAPABILITIES } from '../../data/content'
import { FOCUS_RING, TOUCH_TARGET } from '../../constants/a11y'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useVisibleCount } from '../../hooks/useVisibleCount'
import CapabilityCard from '../ui/CapabilityCard'
import SectionHeading from '../ui/SectionHeading'

const GAP = 24
const AUTOPLAY_MS = 5000

const Capabilities = () => {
  const reducedMotion = useReducedMotion()
  const visibleCount = useVisibleCount()
  const containerRef = useRef<HTMLDivElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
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

  useEffect(() => {
    const start = index + 1
    const end = Math.min(index + visibleCount, CAPABILITIES.length)
    announce(`Showing capabilities ${start} to ${end} of ${CAPABILITIES.length}`)
  }, [index, visibleCount])

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = cardWidth * 0.2
    if (info.offset.x < -threshold && !isLast) next()
    else if (info.offset.x > threshold && !isFirst) prev()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault()
        prev()
        break
      case 'ArrowRight':
        event.preventDefault()
        next()
        break
      case 'Home':
        event.preventDefault()
        goTo(0)
        break
      case 'End':
        event.preventDefault()
        goTo(maxIndex)
        break
      default:
        break
    }
  }

  const handleFocusCapture = () => setIsPaused(true)

  const handleBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    if (carouselRef.current?.contains(event.relatedTarget as Node)) return
    setIsPaused(false)
  }

  const slideOffset = index * (cardWidth + GAP)
  const autoplayActive = !reducedMotion && !isPaused && slideCount > 1 && !isLast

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
          ref={carouselRef}
          className="relative mt-16"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={handleFocusCapture}
          onBlurCapture={handleBlurCapture}
        >
          <div
            ref={containerRef}
            className="overflow-hidden"
            role="region"
            aria-roledescription="carousel"
            aria-label="Biotech capabilities"
            tabIndex={0}
            onKeyDown={handleKeyDown}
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
              aria-live="off"
            >
              {CAPABILITIES.map((capability, slideIndex) => {
                const isVisible =
                  slideIndex >= index && slideIndex < index + visibleCount

                return (
                  <div
                    key={capability.title}
                    className="shrink-0"
                    style={{ width: cardWidth > 0 ? cardWidth : '100%' }}
                    aria-roledescription="slide"
                    aria-label={`${slideIndex + 1} of ${CAPABILITIES.length}`}
                    aria-hidden={!isVisible}
                  >
                    <CapabilityCard capability={capability} />
                  </div>
                )
              })}
            </motion.div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {!isFirst ? (
              <button
                type="button"
                onClick={prev}
                aria-label="Previous capability"
                className={`${TOUCH_TARGET} ${FOCUS_RING} rounded-full border border-theme bg-theme-hover text-theme-soft transition-colors hover:border-teal-500/30 hover:bg-teal-500/10 hover:text-teal-400`}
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

            <div className="flex items-center gap-2" role="group" aria-label="Slide pagination">
              {Array.from({ length: slideCount }, (_, dotIndex) => (
                <button
                  key={dotIndex}
                  type="button"
                  aria-label={`Go to slide ${dotIndex + 1} of ${slideCount}`}
                  aria-current={dotIndex === index ? 'true' : undefined}
                  onClick={() => goTo(dotIndex)}
                  className={`${TOUCH_TARGET} ${FOCUS_RING} rounded-full p-0`}
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      dotIndex === index
                        ? 'h-2 w-8 bg-teal-400'
                        : 'h-2 w-2 bg-[var(--theme-dot)] hover:bg-[var(--theme-dot-hover)]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
            {!isLast ? (
              <button
                type="button"
                onClick={next}
                aria-label="Next capability"
                className={`${TOUCH_TARGET} ${FOCUS_RING} rounded-full border border-theme bg-theme-hover text-theme-soft transition-colors hover:border-teal-500/30 hover:bg-teal-500/10 hover:text-teal-400`}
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

          <p className="sr-only" aria-live="polite">
            {autoplayActive ? 'Carousel autoplay is running' : 'Carousel autoplay is paused'}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Capabilities
