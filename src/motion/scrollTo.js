import { useMotionStore } from '../store/useMotionStore.js'

export function getHeaderHeight() {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--header-h')
  return Number.parseInt(value, 10) || 72
}

export function scrollToTarget(hashOrElement) {
  const element = typeof hashOrElement === 'string'
    ? (hashOrElement === '#' || hashOrElement === '#top' ? document.documentElement : document.querySelector(hashOrElement))
    : hashOrElement

  if (!element) return

  const lenis = useMotionStore.getState().lenis
  if (lenis) {
    lenis.scrollTo(element, { offset: -getHeaderHeight(), duration: 1.4 })
  } else {
    element.scrollIntoView({ behavior: 'auto', block: 'start' })
  }

  if (typeof hashOrElement === 'string' && hashOrElement.startsWith('#') && hashOrElement !== '#') {
    history.pushState(null, '', hashOrElement)
  }

  if (typeof element.tabIndex === 'number') {
    element.tabIndex = -1
    element.focus({ preventScroll: true })
  }
}
