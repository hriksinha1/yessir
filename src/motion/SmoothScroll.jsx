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

    lenis.on('scroll', updateScroll)
    gsap.ticker.lagSmoothing(0)
    gsap.ticker.add(raf)
    useMotionStore.getState().setLenis(lenis)

    Promise.resolve(document.fonts?.ready).then(() => ScrollTrigger.refresh())
    const handleLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', handleLoad)
    document.documentElement.dataset.motionReady = 'true'

    return () => {
      gsap.ticker.remove(raf)
      lenis.off('scroll', updateScroll)
      lenis.destroy()
      useMotionStore.getState().setLenis(null)
      window.removeEventListener('load', handleLoad)
      delete document.documentElement.dataset.motionReady
    }
  }, [reducedMotion])

  return children
}
