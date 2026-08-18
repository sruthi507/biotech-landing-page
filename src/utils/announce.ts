let announceFn: ((message: string) => void) | null = null

export const registerAnnouncer = (fn: (message: string) => void) => {
  announceFn = fn
  return () => {
    announceFn = null
  }
}

/** Programmatically announce dynamic updates to screen readers (WCAG 4.1.3). */
export const announce = (message: string) => {
  announceFn?.(message)
}
