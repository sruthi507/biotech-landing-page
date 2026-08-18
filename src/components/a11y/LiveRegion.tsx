import { useCallback, useEffect, useState } from 'react'
import { registerAnnouncer } from '../../utils/announce'

const LiveRegion = () => {
  const [message, setMessage] = useState('')

  const announceMessage = useCallback((nextMessage: string) => {
    setMessage('')
    requestAnimationFrame(() => setMessage(nextMessage))
  }, [])

  useEffect(() => registerAnnouncer(announceMessage), [announceMessage])

  return (
    <div aria-live="polite" aria-atomic="true" className="sr-only">
      {message}
    </div>
  )
}

export default LiveRegion
