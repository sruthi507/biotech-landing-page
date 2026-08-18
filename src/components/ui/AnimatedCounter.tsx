import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type AnimatedCounterProps = {
  value: number
  suffix?: string
  duration?: number
  className?: string
  label: string
}

const AnimatedCounter = ({
  value,
  suffix = '',
  duration = 2000,
  className = '',
  label,
}: AnimatedCounterProps) => {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.5 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return

    if (reducedMotion) {
      setCount(value)
      setFinished(true)
      return
    }

    let startTime: number | null = null
    let frameId = 0

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * value))

      if (progress < 1) {
        frameId = requestAnimationFrame(animate)
      } else {
        setFinished(true)
      }
    }

    frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [started, value, duration, reducedMotion])

  return (
    <span
      ref={ref}
      className={className}
      aria-label={`${value}${suffix} ${label}`}
      aria-busy={started && !finished}
    >
      {count}
      {suffix}
    </span>
  )
}

export default AnimatedCounter
