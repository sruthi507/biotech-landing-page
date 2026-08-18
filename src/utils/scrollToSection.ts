import { getScrollBehavior } from './getScrollBehavior'

const NAVBAR_OFFSET = 96

export const scrollToSection = (
  href: string,
  behavior: ScrollBehavior = getScrollBehavior(),
) => {
  const id = href.replace(/^#/, '')

  if (!id) {
    window.scrollTo({ top: 0, behavior })
    window.history.pushState(null, '', window.location.pathname + window.location.search)
    return
  }

  const target = document.getElementById(id)
  if (!target) return

  const top = target.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET

  window.scrollTo({ top, behavior })
  window.history.pushState(null, '', `#${id}`)
}
