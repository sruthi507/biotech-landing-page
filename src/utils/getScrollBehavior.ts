/** Respects prefers-reduced-motion for programmatic scrolling (WCAG 2.3.3). */
export const getScrollBehavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
