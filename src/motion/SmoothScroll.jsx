import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap.js'
import { useMotionStore } from '../store/useMotionStore.js'
import useReducedMotion from '../hooks/useReducedMotion.js'

export default function SmoothScroll({ children }) {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      useMotionStore.getState().setLenis(null)
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      syncTouch: false,
      respectReducedMotion: true,
    })

    const updateScroll = () => ScrollTrigger.update()
    const raf = (time) => lenis.raf(time * 1000)
    const lowEnd = navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4
    if (lowEnd) {
      document.documentElement.classList.add('low-end-motion')
    } else {
      document.documentElement.classList.remove('low-end-motion')
    }

    const handleVisibility = () => {
      if (document.hidden) gsap.ticker.sleep()
      else gsap.ticker.wake()
    }
    document.addEventListener('visibilitychange', handleVisibility)

    lenis.on('scroll', updateScroll)
    gsap.ticker.lagSmoothing(0)
    gsap.ticker.add(raf)
    useMotionStore.getState().setLenis(lenis)

    Promise.resolve(document.fonts?.ready).then(() => ScrollTrigger.refresh())
    const handleLoad = () => ScrollTrigger.refresh()
    let resizeTimer
    const handleResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200)
    }
    window.addEventListener('load', handleLoad)
    window.addEventListener('resize', handleResize)
    window.addEventListener('orientationchange', handleResize)
    document.documentElement.dataset.motionReady = 'true'

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility)
      gsap.ticker.wake()
      gsap.ticker.remove(raf)
      lenis.off('scroll', updateScroll)
      lenis.destroy()
      useMotionStore.getState().setLenis(null)
      window.removeEventListener('load', handleLoad)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('orientationchange', handleResize)
      window.clearTimeout(resizeTimer)
      delete document.documentElement.dataset.motionReady
    }
  }, [reducedMotion])

  return children
}
