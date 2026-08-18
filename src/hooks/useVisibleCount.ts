import { useEffect, useState } from 'react'

export const useVisibleCount = () => {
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
